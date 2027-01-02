import { useState } from 'react';
import { useAskMe } from '../home/useAskMe';
import AskMeCharacter from './AskMeCharacter';
import { useSpokenAnswer } from './useSpokenAnswer';
import p from '../shared/Paper.module.css';
import s from './AskMe.module.css';

const Questions = ({ of, onPick }) => (
	// Keeps the focus where it is, so a phone's keyboard doesn't jump.
	<ul>{of.map((question) => <li key={question}><button type="button" className={p.link} onMouseDown={(e) => e.preventDefault()} onClick={() => onPick(question)}>{question}</button></li>)}</ul>
);

const Room = ({ name, className }) => (
	<picture>
		<source media="(max-width: 560px)" srcSet={`/ask/${name}-tall.webp`} />
		<img src={`/ask/${name}-wide.webp`} alt="" loading="lazy" decoding="async" className={className} />
	</picture>
);

const paragraphs = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean);
// the answer's words, each with its place in the whole answer
function spokenLines(text) {
	let place = 0;
	return paragraphs(text).map((line) => line.split(/\s+/).map((word) => { place += 1; return { word, place }; }));
}

// The chatbot, under the letter: the drawn me across a table. I listen while you type, and talk while the answer appears.
// How it answers is in useAskMe.js and pages/api/ask.js.
export default function AskMe() {
	const { inputRef, input, setInput, ask, reset, messages, hasThread, loading, error, failed, setError, suggestions, followUps } = useAskMe();
	const [focused, setFocused] = useState(false);
	const last = messages[messages.length - 1];
	const answer = last?.role === 'assistant' ? last.content : '';
	const question = messages[messages.length - (answer ? 2 : 1)]?.content;
	const earlier = messages.slice(0, answer ? -2 : -1);
	const { heard, talking, finish } = useSpokenAnswer(answer, messages.length);
	const mood = talking ? 'talk' : loading ? 'think' : input.trim() ? 'listen' : focused ? 'look' : 'wait';

	const put = (text) => {
		if (!text.trim() || loading) return;
		finish();
		ask(text);
		if (window.matchMedia('(pointer: coarse)').matches) inputRef.current?.blur(); // puts the phone's keyboard away
		// A small phone shows my face and the answer together only from here.
		const room = document.getElementById('ask-room');
		if (window.innerWidth <= 560 || room.getBoundingClientRect().top > 0) document.getElementById(window.innerWidth <= 560 ? 'ask-me' : 'ask').scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
	};

	return (
		<aside id="ask" className={s.ask} aria-labelledby="ask-title">
			<h3 id="ask-title" className={s.title}>Pull up a&nbsp;chair</h3>
			<div id="ask-room" className={s.room}>
				<Room name="back" className={s.back} />
				<div id="ask-me" className={s.me}><AskMeCharacter mood={mood} /></div>
				<Room name="front" className={s.front} />
				<form className={s.card} onSubmit={(event) => { event.preventDefault(); put(input); }}>
					<input ref={inputRef} type="text" value={input} onChange={(e) => { finish(); setInput(e.target.value); }} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} placeholder={hasThread ? 'Ask me more' : 'Ask me anything'} aria-label="Ask a question about Sreekaran’s background" maxLength={500} readOnly={loading} autoComplete="off" enterKeyHint="send" />
					<button type="submit" className={p.link} disabled={loading || !input.trim()}>Ask</button>
				</form>
			</div>
			<p className={s.note}>Ask what you’d ask me in an interview. An AI answers for me, from my resume and projects. It can get details wrong, so the resume has the final word.</p>

			<div className={s.below}>
				<div className="sr-only" role="log" aria-live="polite" aria-label="Questions and answers">
					{messages.map((message, i) => <p key={i}>{message.role === 'user' ? 'You asked: ' : 'The assistant answered: '}{message.content}</p>)}
					{loading && <p>Thinking…</p>}
				</div>

				{hasThread && (
					<div aria-hidden="true">
						<p className={s.question}>{question}</p>
						{loading && <p className={s.say}>Let me think…</p>}
						{/* Every word holds its place from the start, so nothing shifts while I talk. */}
						{answer && (
							<div className={s.say} data-long={answer.length > 260 || undefined}>
								{spokenLines(answer).map((line) => <p key={line[0].place}>{line.map(({ word, place }) => <span key={place} className={place > heard ? s.unsaid : undefined}>{word} </span>)}</p>)}
							</div>
						)}
					</div>
				)}

				{error && (
					<p className={s.say} role="alert">
						{error}
					</p>
				)}

				{error && (
					<div className={s.after}>
						{failed && <button type="button" className={`${p.link} ${s.again}`} onClick={() => ask(failed, true)}>Ask again</button>}
						<button type="button" className={p.link} onClick={() => { setInput(failed); setError(''); inputRef.current?.focus(); }}>Change the question</button>
					</div>
				)}

				{!loading && !talking && !error && (!hasThread || followUps.length > 0) && (
					<div className={s.more}>
						{!hasThread && <p>Or press one of these</p>}
						<Questions of={hasThread ? followUps.slice(0, 2) : suggestions.map((item) => item.question)} onPick={put} />
					</div>
				)}

				{hasThread && !error && (
					<div className={s.after}>
						{earlier.length > 0 && !loading && !talking && (
							<details>
								<summary className={p.link}>Earlier answers</summary>
								{earlier.map((message, i) => <div key={i} className={message.role === 'user' ? s.asked : undefined}>{paragraphs(message.content).map((line, n) => <p key={n}>{line}</p>)}</div>)}
							</details>
						)}
						{talking ? <button type="button" className={p.link} onClick={finish}>Show it all</button> : <button type="button" className={p.link} onClick={reset}>Start over</button>}
					</div>
				)}
			</div>
		</aside>
	);
}
