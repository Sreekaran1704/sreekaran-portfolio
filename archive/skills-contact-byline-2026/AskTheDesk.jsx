import { useAskMe } from './useAskMe';
import { AskBar, ErrorNotice, FollowUps, Suggestions, Thread } from './AskMeParts';

// The chatbot, set beside the letters: a question now, for a reader not ready to write.
function AskTheDesk() {
	const askMe = useAskMe();
	const { hasThread, error, loading } = askMe;

	return (
		<aside className="np-box np-ask" aria-labelledby="np-ask-title">
			<div className="np-ask-lead">
				<h3 id="np-ask-title" className="np-ask-title">
					Not ready to write yet? Ask first.
				</h3>
				<p className="np-box-note">
					Ask what you&rsquo;d ask me in an interview. An AI assistant answers from my
					resume, projects and experience. It can get details wrong, so the
					resume has the final word.
				</p>
			</div>

			<div className="np-ask-desk">
			<AskBar
				inputRef={askMe.inputRef}
				input={askMe.input}
				setInput={askMe.setInput}
				setFocused={askMe.setFocused}
				hasThread={hasThread}
				loading={loading}
				onSubmit={() => askMe.ask(askMe.input)}
			/>

			{!hasThread && !loading && (
				<Suggestions suggestions={askMe.suggestions} onPick={askMe.ask} />
			)}

			{hasThread && (
				<Thread messages={askMe.messages} loading={loading} threadEndRef={askMe.threadEndRef} />
			)}

			{error && (
				<ErrorNotice
					error={error}
					onDismiss={() => {
						askMe.setError('');
						if (askMe.inputRef.current) askMe.inputRef.current.focus();
					}}
				/>
			)}

			{hasThread && askMe.followUps.length > 0 && !loading && (
				<FollowUps followUps={askMe.followUps} onPick={askMe.ask} />
			)}

			{hasThread && (
				<button type="button" className="np-text-btn" onClick={askMe.reset}>
					Clear conversation
				</button>
			)}
			</div>
		</aside>
	);
}

export default AskTheDesk;
