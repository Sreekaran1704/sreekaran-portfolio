import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useRouter } from 'next/router';
import SmogTruck, { SMOG_END_AT, SMOG_SWAP_AT } from './SmogTruck';
import EditionWindow from './EditionWindow';
import RainShower, { RAIN_END_AT, RAIN_REVEAL_AT } from './RainShower';

// Switches the whole paper between the colour edition and a black & white
// print edition. The choice lives on <html data-edition>, set before first
// paint by the script in _document so a returning reader never sees a flash.
export const EDITION_KEY = 'np-edition';

function EditionToggle({ short = false }) {
	const router = useRouter();
	const [edition, setEdition] = useState('colour');
	// Which little show is playing: 'rain' into colour, 'smog' into black & white.
	const [show, setShow] = useState(null);
	const showTimers = useRef([]);

	useEffect(() => {
		setEdition(document.documentElement.getAttribute('data-edition') === 'bw' ? 'bw' : 'colour');
		return () => showTimers.current.forEach(clearTimeout);
	}, []);

	const apply = (value) => {
		setEdition(value);
		if (value === 'bw') {
			document.documentElement.setAttribute('data-edition', 'bw');
		} else {
			document.documentElement.removeAttribute('data-edition');
		}
		try {
			window.localStorage.setItem(EDITION_KEY, value);
		} catch (err) {
			// Storage can be blocked; the switch still works for this visit.
		}
		// Keep shared edition links in sync so a reload preserves this choice.
		const url = new URL(window.location.href);
		if (url.searchParams.has('edition')) {
			url.searchParams.set('edition', value);
			router.replace(`${url.pathname}${url.search}${url.hash}`, undefined, {
				shallow: true,
				scroll: false,
			});
		}
	};

	const stopShow = () => {
		showTimers.current.forEach(clearTimeout);
		showTimers.current = [];
		setShow(null);
	};

	// The rain washes the colour edition down the page from the top.
	const washInColour = () => {
		const root = document.documentElement;
		if (!document.startViewTransition) {
			apply('colour');
			return;
		}
		root.setAttribute('data-rain-reveal', '');
		document
			.startViewTransition(() => flushSync(() => apply('colour')))
			.finished.finally(() => root.removeAttribute('data-rain-reveal'));
	};

	// One press sends the paper to its other edition. A press during a show skips
	// to where it was heading.
	const press = () => {
		if (show) {
			const heading = show === 'rain' ? 'colour' : 'bw';
			stopShow();
			apply(heading);
			return;
		}
		const toColour = edition === 'bw';
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			apply(toColour ? 'colour' : 'bw');
			return;
		}
		setShow(toColour ? 'rain' : 'smog');
		showTimers.current = [
			setTimeout(toColour ? washInColour : () => apply('bw'), toColour ? RAIN_REVEAL_AT : SMOG_SWAP_AT),
			setTimeout(() => setShow(null), toColour ? RAIN_END_AT : SMOG_END_AT),
		];
	};

	return (
		<>
			{show === 'rain' && <RainShower />}
			{show === 'smog' && <SmogTruck />}
			<button type="button" className="ed-switch" data-show={show || undefined} onClick={press}>
				<EditionWindow />
				{/* Both are here and edition.css shows the right one before React loads. */}
				<span className="ed-words">
					{short ? (
						<>
							<span className="ed-when-colour">Black &amp; white</span>
							<span className="ed-when-bw">Color</span>
						</>
					) : (
						<>
							<span className="ed-when-colour"><strong>Color edition</strong> <small>Make it black &amp; white</small></span>
							<span className="ed-when-bw"><strong>Black &amp; white edition</strong> <small>Bring back the color</small></span>
						</>
					)}
				</span>
			</button>
		</>
	);
}

export default EditionToggle;
