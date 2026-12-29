import { useEffect, useRef } from 'react';

// Fades a block up into place the first time it scrolls into view. The server
// sends every block visible; only blocks still below the screen are hidden, once
// the page is running, so nothing waits on JavaScript to be read. CSS does the
// motion ([data-reveal] in story.css) and turns it off on phones and for
// readers who prefer reduced motion.
function Reveal({ as: Tag = 'div', delay = 0, children, ...rest }) {
	const ref = useRef(null);

	useEffect(() => {
		const el = ref.current;
		if (!el || typeof IntersectionObserver === 'undefined') return undefined;
		if (el.getBoundingClientRect().top < window.innerHeight) return undefined;
		el.setAttribute('data-reveal', 'waiting');
		const observer = new IntersectionObserver(
			([entry]) => {
				// Also shows a block the reader jumped past, so scrolling back never finds a gap.
				if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
				el.setAttribute('data-reveal', 'shown');
				observer.disconnect();
			},
			{ rootMargin: '0px 0px -60px 0px' }
		);
		observer.observe(el);
		return () => {
			observer.disconnect();
			el.setAttribute('data-reveal', '');
		};
	}, []);

	return (
		<Tag ref={ref} data-reveal="" {...rest} style={delay ? { '--reveal-delay': `${delay}s`, ...rest.style } : rest.style}>
			{children}
		</Tag>
	);
}

export default Reveal;
