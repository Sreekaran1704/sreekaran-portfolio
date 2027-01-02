import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import Nameplate from './Nameplate';
import SiteNav from './SiteNav';

const edition = { home: '/', plate: 'portfolio', mark: 'Sreekaran Reddy Portfolio' };

function AppMasthead() {
	const router = useRouter();
	const mastRef = useRef(null);

	// The nameplate goes to the edition's clean URL. Already there, it just
	// scrolls back to the top and drops any #section from the address bar.
	const goHome = (event) => {
		if (router.pathname !== edition.home) return;
		event.preventDefault();
		window.history.replaceState(window.history.state, '', edition.home);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	// Set after load so the masthead shows the reader's own date, and kept current
	// for a page left open: it turns over at midnight, and is checked again when
	// the reader comes back, since a sleeping laptop delays timers.
	const [today, setToday] = useState('');
	useEffect(() => {
		let timer;
		const update = () => {
			const now = new Date();
			setToday(now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
			clearTimeout(timer);
			timer = setTimeout(update, new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now);
		};
		update();
		document.addEventListener('visibilitychange', update);
		return () => {
			clearTimeout(timer);
			document.removeEventListener('visibilitychange', update);
		};
	}, []);

	return (
		<>
			<SiteNav plate={edition.plate} home={edition.home} mark={edition.mark} today={today} mastRef={mastRef} onHome={goHome} />
			<header ref={mastRef} className="np-masthead" data-plate={edition.plate}>
				<div className="np-wrap">
					<Link href={edition.home} className="np-nameplate" onClick={goHome}>
						<Nameplate plate={edition.plate} fetchPriority="high" />
					</Link>
				</div>
			</header>
		</>
	);
}

export default AppMasthead;
