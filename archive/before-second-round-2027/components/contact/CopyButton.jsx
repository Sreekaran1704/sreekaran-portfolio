import { useEffect, useRef, useState } from 'react';

// Copies text and flips the label to a confirmation for a moment.
function CopyButton({ text, className, children }) {
	const [copied, setCopied] = useState(false);
	const timer = useRef();

	useEffect(() => () => clearTimeout(timer.current), []);

	const copy = async () => {
		let ok = false;
		try {
			await navigator.clipboard.writeText(text);
			ok = true;
		} catch {
			// Some browsers refuse the async clipboard; fall back to a hidden field.
			const field = document.createElement('textarea');
			field.value = text;
			field.setAttribute('readonly', '');
			field.style.position = 'fixed';
			field.style.opacity = '0';
			document.body.appendChild(field);
			field.select();
			ok = document.execCommand('copy');
			field.remove();
		}
		if (!ok) return; // The link beside it still works.
		setCopied(true);
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setCopied(false), 2000);
	};

	return (
		<button type="button" className={className} onClick={copy}>
			<span aria-live="polite">{copied ? 'Copied' : children}</span>
		</button>
	);
}

export default CopyButton;
