import { useCallback, useEffect, useRef, useState } from 'react';
import {
	defaultSuggestions,
	getFollowUps,
	pickSuggestions,
} from '../../data/askMeSuggestions';

// All the Ask Me state, kept separate from layout so the hero can position the
// bar, the suggestion panel and the thread independently, they sit in
// different places on the clothesline rather than stacking in one card.
export function useAskMe() {
	const [input, setInput] = useState('');
	const [messages, setMessages] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const [failed, setFailed] = useState(''); // the question that got no answer, so it can be asked again
	const [focused, setFocused] = useState(false);
	const [suggestions, setSuggestions] = useState(defaultSuggestions);
	const [followUps, setFollowUps] = useState([]);

	const inputRef = useRef(null);
	const threadEndRef = useRef(null);
	// Guards against a stale in-flight response overwriting a newer one.
	const requestIdRef = useRef(0);
	const requestControllerRef = useRef(null);

	useEffect(() => () => {
		requestIdRef.current += 1;
		requestControllerRef.current?.abort();
	}, []);

	const hasThread = messages.length > 0;

	// Randomize on the client only, server and client must agree on first paint.
	useEffect(() => {
		setSuggestions(pickSuggestions());
	}, []);

	useEffect(() => {
		if (hasThread && threadEndRef.current) {
			const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			threadEndRef.current.scrollIntoView({
				behavior: reduceMotion ? 'auto' : 'smooth',
				block: 'nearest',
			});
		}
	}, [messages, loading, hasThread]);

	const ask = useCallback(
		async (rawQuestion, again = false) => {
			const question = rawQuestion.trim();
			if (!question || loading || requestControllerRef.current) return;

			const requestId = requestIdRef.current + 1;
			requestIdRef.current = requestId;
			const controller = new AbortController();
			requestControllerRef.current = controller;
			const timeoutId = setTimeout(() => controller.abort(), 45000);

			const history = messages.map((m) => ({ role: m.role, content: m.content }));

			setMessages((prev) => (again ? prev : [...prev, { role: 'user', content: question }]));
			setInput('');
			setError('');
			setFailed('');
			setFollowUps([]);
			setFocused(false);
			setLoading(true);

			try {
				const send = async () => {
					const res = await fetch('/api/ask', {
						signal: controller.signal,
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify({ question, history }),
					});
					return { res, data: await res.json().catch(() => ({})) };
				};

				// The free AI service takes about one question at a time. When it
				// names a short wait, wait that long and ask again, twice at most.
				let { res, data } = await send();
				for (let tries = 0; tries < 2 && res.status === 429 && data.retryAfter <= 20 && data.retryAfter > 0; tries += 1) {
					await new Promise((resolve) => setTimeout(resolve, data.retryAfter * 1000 + 300));
					if (requestIdRef.current !== requestId || controller.signal.aborted) break;
					({ res, data } = await send());
				}
				if (requestIdRef.current !== requestId) return;

				if (!res.ok || !data.answer) {
					setFailed(question);
					setError(
						data.error ||
							'I couldn’t get an answer just now.'
					);
					return;
				}

				setMessages((prev) => [...prev, { role: 'assistant', content: data.answer }]);
				setFollowUps(getFollowUps(question, data.answer));
			} catch (err) {
				if (requestIdRef.current !== requestId) return;
				setFailed(question);
				setError(
					controller.signal.aborted
						? 'That took too long.'
						: 'I couldn’t be reached. Check your connection.'
				);
			} finally {
				clearTimeout(timeoutId);
				if (requestIdRef.current === requestId) {
					requestControllerRef.current = null;
					setLoading(false);
				}
			}
		},
		[loading, messages]
	);

	const reset = useCallback(() => {
		requestIdRef.current += 1;
		requestControllerRef.current?.abort();
		requestControllerRef.current = null;
		setMessages([]);
		setFollowUps([]);
		setError('');
		setInput('');
		setLoading(false);
	}, []);

	// Focus is tracked on a wrapper holding both the bar and the panel, so tabbing
	// from the input to a suggestion doesn't count as leaving. relatedTarget is
	// where focus is going, null when it leaves the document entirely.
	const handleWrapperBlur = useCallback((event) => {
		if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
	}, []);

	return {
		input,
		setInput,
		messages,
		loading,
		error,
		failed,
		setError,
		focused,
		setFocused,
		suggestions,
		followUps,
		hasThread,
		inputRef,
		threadEndRef,
		ask,
		reset,
		handleWrapperBlur,
		showRecommended: focused && !hasThread && !input.trim() && !loading,
	};
}
