import { useAskMe } from '../home/useAskMe';
import p from '../shared/Paper.module.css';
import s from './AskMe.module.css';

const Question = ({ children, onPick }) => (
	// Keeps the focus where it is, so a phone's keyboard doesn't jump.
	<li><button type="button" className={p.link} onMouseDown={(e) => e.preventDefault()} onClick={() => onPick(children)}>{children}</button></li>
);

// The chatbot, under the letter: a question now, for a reader not ready to write. How it answers is in useAskMe.js and pages/api/ask.js.
export default function AskMe() {
	const { inputRef, input, setInput, ask, reset, messages, hasThread, loading, error, setError, suggestions, followUps, threadEndRef } = useAskMe();
	return (
		<aside className={s.ask} aria-labelledby="ask-title">
			<div>
				<h3 id="ask-title">Not ready to write yet? Ask first.</h3>
				<p className={p.text}>Ask what you’d ask me in an interview. An AI assistant answers from my resume, projects and experience. It can get details wrong, so the resume has the final word.</p>
			</div>
			<div className={s.desk}>
				<form className={s.bar} onSubmit={(event) => { event.preventDefault(); ask(input); }}>
					<input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder={hasThread ? 'Ask a follow-up' : 'Ask me about my work'} aria-label="Ask a question about Sreekaran’s background" maxLength={500} disabled={loading} />
					<button type="submit" className={p.link} disabled={loading || !input.trim()}>Ask</button>
				</form>

				{hasThread && (
					<div className={s.thread} role="log" aria-label="Questions and answers" aria-live="polite">
						{messages.map((message, i) => (
							<div key={i} className={message.role === 'user' ? s.asked : undefined}>
								<span className="sr-only">{message.role === 'user' ? 'You asked:' : 'The assistant answered:'}</span>
								{message.content.split('\n').filter(Boolean).map((line, n) => <p key={n}>{line}</p>)}
							</div>
						))}
						{loading && <p className={s.wait}>Looking it up…</p>}
						<div ref={threadEndRef} />
					</div>
				)}

				{error && (
					<p className={s.error} role="alert">
						{error} <button type="button" className={p.link} onClick={() => { setError(''); inputRef.current?.focus(); }}>Dismiss</button>
					</p>
				)}

				{!loading && (hasThread ? followUps.length > 0 : true) && (
					<div className={s.more}>
						<p>{hasThread ? 'You could ask next' : 'Or press one of these'}</p>
						<ul>{(hasThread ? followUps : suggestions.map((item) => item.question)).map((question) => <Question key={question} onPick={ask}>{question}</Question>)}</ul>
					</div>
				)}

				{hasThread && <button type="button" className={`${p.link} ${s.clear}`} onClick={reset}>Start over</button>}
			</div>
		</aside>
	);
}
