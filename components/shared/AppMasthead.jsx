import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import EditionToggle from './EditionToggle';
import Nameplate from './Nameplate';
import { BackIcon, BagIcon, CapIcon, FilesIcon, LetterIcon, MoreIcon, NibIcon, PageIcon, PaperIcon, PortraitIcon, TypeIcon } from './TabIcons';

// On a phone, `primary` links sit in the tab bar and the rest open from More.
const navLinks = [
	{ name: 'Front Page', href: '/#home', tone: 'front', Icon: PaperIcon, primary: true, page: 'A1' },
	{ name: 'Projects', href: '/#projects', tone: 'projects', Icon: FilesIcon, primary: true, page: 'B1' },
	{ name: 'Experience', href: '/#experience', tone: 'experience', Icon: BagIcon, primary: true, page: 'C1' },
	{ name: 'About', href: '/#about', tone: 'about', Icon: PortraitIcon, page: 'D1' },
	{ name: 'Writing', href: '/#articles', tone: 'writing', Icon: NibIcon, primary: true, page: 'E1' },
	{ name: 'Skills', href: '/#skills', tone: 'skills', Icon: TypeIcon, page: 'F1' },
	{ name: 'Contact', href: '/#contact', tone: 'contact', Icon: LetterIcon, page: 'G1' },
];

// The resume is its own edition of the paper, with its own sections. Each
// link keeps the desk colour its section uses on the page.
const resumeLinks = [
	{ name: 'Summary', href: '/resume#summary', tone: 'front', Icon: PageIcon, primary: true },
	{ name: 'Experience', href: '/resume#experience', tone: 'experience', Icon: BagIcon, primary: true },
	{ name: 'Projects', href: '/resume#projects', tone: 'projects', Icon: FilesIcon, primary: true },
	{ name: 'Education', href: '/resume#education', tone: 'about', Icon: CapIcon, primary: true },
	{ name: 'Skills', href: '/resume#skills', tone: 'skills', Icon: TypeIcon },
	{ name: '← Portfolio', tabName: 'Portfolio', href: '/', tone: 'contact', Icon: BackIcon },
];

const editions = {
	portfolio: {
		links: navLinks,
		home: '/',
		plate: 'portfolio',
		mark: 'Sreekaran Reddy Portfolio',
		ear: 'Late Edition',
		earNote: 'M.S. Computer Science · 3.97 GPA',
	},
	resume: {
		links: resumeLinks,
		home: '/resume',
		plate: 'resume',
		mark: 'Sreekaran Résumé',
		ear: 'Special Edition',
		earNote: 'Data Scientist · 3.97 GPA',
	},
};

const sectionId = (href) => href.split('#')[1];

function AppMasthead() {
	const router = useRouter();
	const edition = router.pathname === '/resume' ? editions.resume : editions.portfolio;
	const { links } = edition;

	// The nameplate goes to the edition's clean URL. Already there, it just
	// scrolls back to the top and drops any #section from the address bar.
	const goHome = (event) => {
		if (router.pathname !== edition.home) return;
		event.preventDefault();
		window.history.replaceState(window.history.state, '', edition.home);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};
	const mastRef = useRef(null);
	const tabsRef = useRef(null);
	const moreRef = useRef(null);
	const [activeSection, setActiveSection] = useState('');
	const [stuck, setStuck] = useState(false);
	const [moreOpen, setMoreOpen] = useState(false);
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
	const closeMore = () => setMoreOpen(false);
	// A pressed link marks its section at once and holds it there while the page
	// scrolls, so the marker doesn't flash across every section on the way.
	const heading = useRef(null);
	const goTo = (event, href) => {
		if (router.pathname !== edition.home || !sectionId(href)) return;
		heading.current = { id: sectionId(href), until: event.timeStamp + 2000 };
		setActiveSection(sectionId(href));
	};
	// The page turner in the stuck bar, as an e-paper keeps: the page the reader
	// is on, with the pages either side a click away.
	const pageIndex = Math.max(links.findIndex((link) => sectionId(link.href) === activeSection), 0);
	const prevPage = links[pageIndex - 1];
	const nextPage = links[pageIndex + 1];
	const moreLinks = links.filter((link) => !link.primary);
	// Which of the five phone tabs the marker sits behind: More is the last.
	const tabIndex = links.filter((link) => link.primary).findIndex((link) => sectionId(link.href) === activeSection);
	const activeMoreLink = moreLinks.find((link) => sectionId(link.href) === activeSection);
	// Once the nameplate scrolls away, the section bar carries a small one.
	useEffect(() => {
		const el = mastRef.current;
		if (!el || typeof IntersectionObserver === 'undefined') return undefined;
		const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting));
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (router.pathname !== '/' && router.pathname !== '/resume') return undefined;

		let frame;
		const updateActiveSection = () => {
			const sections = links
				.map((link) => document.getElementById(sectionId(link.href)))
				.filter(Boolean)
				.sort((a, b) => a.offsetTop - b.offsetTop);
			const marker = window.innerHeight * 0.3;
			let current = sectionId(links[0].href);
			for (const section of sections) {
				if (section.getBoundingClientRect().top <= marker) current = section.id;
			}
			if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
				current = sections[sections.length - 1]?.id || current;
			}
			const held = heading.current;
			if (held && held.id !== current && performance.now() < held.until) return;
			heading.current = null;
			setActiveSection(current);
		};
		const onScrollEnd = () => { heading.current = null; updateActiveSection(); };
		const onScroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(updateActiveSection);
		};
		// The reader taking over the scroll lets go of the held section.
		const letGo = () => { heading.current = null; };
		updateActiveSection();
		window.addEventListener('wheel', letGo, { passive: true });
		window.addEventListener('touchmove', letGo, { passive: true });
		window.addEventListener('scrollend', onScrollEnd);
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('wheel', letGo);
			window.removeEventListener('touchmove', letGo);
			window.removeEventListener('scrollend', onScrollEnd);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	}, [router.pathname, links]);

	// Where the section bar runs out of room (a small tablet), keep the current
	// section's tab in view as the reader moves down.
	useEffect(() => {
		const tabs = tabsRef.current;
		const active = tabs?.querySelector('a.is-active');
		if (!active || tabs.scrollWidth <= tabs.clientWidth) return;
		const tabBox = active.getBoundingClientRect();
		const barBox = tabs.getBoundingClientRect();
		tabs.scrollBy({
			left: tabBox.left - barBox.left - (barBox.width - tabBox.width) / 2,
			behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
		});
	}, [activeSection]);

	// The More row follows a finger down, and a long enough pull closes it.
	const pull = useRef(null);
	const onPullStart = (event) => { pull.current = event.touches[0].clientY; };
	const onPull = (event) => {
		if (pull.current === null) return;
		const by = Math.max(0, event.touches[0].clientY - pull.current);
		event.currentTarget.style.transform = by ? `translateY(${by}px)` : '';
	};
	const onPullEnd = (event) => {
		const by = pull.current === null ? 0 : event.changedTouches[0].clientY - pull.current;
		pull.current = null;
		event.currentTarget.style.transform = '';
		if (by > 56) closeMore();
	};

	// The More row closes on a browser back or forward as well as on a tap.
	useEffect(() => {
		const close = () => setMoreOpen(false);
		router.events.on('routeChangeStart', close);
		router.events.on('hashChangeStart', close);
		return () => {
			router.events.off('routeChangeStart', close);
			router.events.off('hashChangeStart', close);
		};
	}, [router.events]);

	useEffect(() => {
		if (!moreOpen) return undefined;
		const onKeyDown = (event) => {
			if (event.key !== 'Escape') return;
			setMoreOpen(false);
			moreRef.current?.focus();
		};
		document.addEventListener('keydown', onKeyDown);
		return () => document.removeEventListener('keydown', onKeyDown);
	}, [moreOpen]);

	// Tabbing out of the bar closes the row too.
	const onNavBlur = (event) => {
		if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMore();
	};

	return (
		<>
			<header ref={mastRef} className="np-masthead">
				<div className="np-wrap">
					{/* One strip above the nameplate: ear, edition switch, ear. */}
					<div className="np-earline">
						<div className="np-edition-bar">
							<EditionToggle />
						</div>
						<span className="np-dateline">{today}</span>
						<span className="np-ear np-ear-right">
							<strong>{edition.ear}</strong>
							{edition.earNote}
						</span>
					</div>

					<Link href={edition.home} className="np-nameplate" onClick={goHome}>
						<Nameplate plate={edition.plate} fetchPriority="high" />
					</Link>

					<div className="np-mast-rule" aria-hidden="true" />
				</div>
			</header>

			<nav className={`np-sections ${stuck ? 'is-stuck' : ''}`} aria-label="Sections" onBlur={onNavBlur}>
				<div className="np-wrap np-sections-inner">
					<Link href={edition.home} className="np-sections-mark" aria-hidden={!stuck} tabIndex={stuck ? 0 : -1} onClick={goHome}>
						<Nameplate plate="name" size="small" alt={edition.mark} />
					</Link>
					<ul ref={tabsRef} data-marked={moreOpen || Boolean(activeSection)} style={{ '--tab': moreOpen || activeMoreLink ? 4 : Math.max(tabIndex, 0) }}>
						{links.map((link) => {
							const id = sectionId(link.href);
							const isActive = Boolean(id) && activeSection === id;
							return (
								<li
									key={link.name}
									className={link.primary ? undefined : 'np-tab-extra'}
									style={{ '--c': `var(--c-${link.tone})` }}
								>
									<Link
										href={link.href}
										className={isActive ? 'is-active' : ''}
										aria-current={isActive ? 'location' : undefined}
										onClick={(event) => { goTo(event, link.href); closeMore(); }}
									>
										{/* On a phone this bar is a bottom tab bar (see mobile.css). */}
										<span className="np-tab-icon" aria-hidden="true"><link.Icon /></span>
										<span className="np-wide-only">{link.name}</span>
										<span className="np-phone-only">{link.tabName || link.name}</span>
									</Link>
								</li>
							);
						})}
						<li
							className="np-tab-more"
							style={activeMoreLink ? { '--c': `var(--c-${activeMoreLink.tone})` } : undefined}
						>
							<button
								ref={moreRef}
								type="button"
								className={`np-tab-more-btn ${activeMoreLink ? 'is-active' : ''} ${moreOpen ? 'is-open' : ''}`}
								aria-expanded={moreOpen}
								aria-controls="np-more-panel"
								onClick={() => setMoreOpen((open) => !open)}
							>
								<span className="np-tab-icon" aria-hidden="true"><MoreIcon /></span>
								<span>More</span>
							</button>
						</li>
					</ul>
					{router.pathname === '/' && (
						<span className="np-page-turner">
							{prevPage ? (
								<Link href={prevPage.href} onClick={(event) => goTo(event, prevPage.href)} aria-label={`Previous page: ${prevPage.name}`}><FiChevronLeft aria-hidden="true" /></Link>
							) : <span aria-hidden="true" />}
							<span className="np-page-now">Page {links[pageIndex].page}</span>
							{nextPage ? (
								<Link href={nextPage.href} onClick={(event) => goTo(event, nextPage.href)} aria-label={`Next page: ${nextPage.name}`}><FiChevronRight aria-hidden="true" /></Link>
							) : <span aria-hidden="true" />}
						</span>
					)}
				</div>

				{moreOpen && (
					<>
						<div className="np-more-scrim" aria-hidden="true" onClick={closeMore} />
						<div id="np-more-panel" className="np-more-panel" role="group" aria-label="More sections" onTouchStart={onPullStart} onTouchMove={onPull} onTouchEnd={onPullEnd} onTouchCancel={onPullEnd}>
							<i className="np-more-grip" aria-hidden="true" />
							{moreLinks.map((link) => {
								const isActive = link === activeMoreLink;
								return (
									<Link
										key={link.name}
										href={link.href}
										className={`np-more-item ${isActive ? 'is-active' : ''}`}
										style={{ '--c': `var(--c-${link.tone})` }}
										aria-current={isActive ? 'location' : undefined}
										onClick={(event) => { goTo(event, link.href); closeMore(); }}
									>
										<span className="np-tab-icon" aria-hidden="true"><link.Icon /></span>
										<span>{link.tabName || link.name}</span>
									</Link>
								);
							})}
						</div>
					</>
				)}
			</nav>
		</>
	);
}

export default AppMasthead;
