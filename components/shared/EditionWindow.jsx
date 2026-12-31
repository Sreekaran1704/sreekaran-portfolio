import WarangalGate from './WarangalGate';

const INK = '#1b1714';

// A small view of Warangal's stone gateway, where the first job in this paper was.
function Scene() {
	return (
		<svg viewBox="0 0 120 50" preserveAspectRatio="xMidYMid slice" focusable="false">
			<rect width="120" height="50" fill="#a9c6ea" />
			<g stroke="#c98a12" strokeWidth="1.3" strokeLinecap="round">
				<path d="M96 1.5 V3.5 M96 24.5 V26.5 M83.5 14 H85.5 M106.5 14 H108.5 M87.2 5.2 L88.6 6.6 M103.4 21.4 L104.8 22.8 M104.8 5.2 L103.4 6.6 M88.6 21.4 L87.2 22.8" />
			</g>
			<circle cx="96" cy="14" r="7" fill="#f0b83c" stroke={INK} strokeWidth="1" />
			<path d="M0 33 C12 23 24 21 38 30 C50 22 74 21 86 30 C98 24 110 25 120 30 V50 H0 Z" fill="#7796cc" stroke={INK} strokeWidth="1" />
			<path d="M0 40 C24 34 44 37 60 38 C82 34 102 36 120 38 V50 H0 Z" fill="#66a55f" stroke={INK} strokeWidth="1" />
			<g transform="translate(45 44) scale(.42)"><WarangalGate stone="#f5e9d0" shade="#d8c6a2" sky="#a9c6ea" line={INK} /></g>
			<path d="M0 44 H120 V50 H0 Z" fill="#74404c" stroke={INK} strokeWidth="1" />
			<path d="M6 47.2 H16 M28 47.2 H38 M50 47.2 H60 M72 47.2 H82 M94 47.2 H104" stroke="#f5e9d0" strokeWidth="1" />
		</svg>
	);
}

// The picture on the edition switch, and a small rehearsal of what a tap does to
// the page: the truck pulls the grey across, and the rain rinses it off again.
// Which half shows follows <html data-edition> in edition.css, so a returning
// reader never sees the wrong one.
export default function EditionWindow() {
	return (
		<span className="ed-window" aria-hidden="true">
			<Scene />
			<span className="ed-smog"><span className="ed-rinse"><Scene /></span></span>
			<svg className="ed-actors" viewBox="0 0 120 50" preserveAspectRatio="xMidYMid slice" focusable="false">
				<g className="ed-rain" stroke="#4f6dae" strokeWidth="1.4" strokeLinecap="round">
					<path d="M79 22 l-2 6 M89 24 l-2 6 M99 22 l-2 6 M109 24 l-2 6 M84 33 l-2 6 M94 35 l-2 6 M104 33 l-2 6" />
				</g>
				<path className="ed-cloud" d="M78 21 C71 21 70 12 77 11.5 C78 4 89 2 92.5 7.5 C97 3 106 5 106.5 11 C114 11 114 21 107 21 Z" fill="#fff" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
				<g className="ed-truck">
					<g fill="#5b5752" stroke={INK} strokeWidth="0.8">
						<circle className="ed-puff" cx="9" cy="25" r="3" />
						<circle className="ed-puff" cx="4" cy="20" r="4" />
					</g>
					<path d="M12 28 h2.6 v5 h-2.6 Z" fill={INK} />
					<path d="M0 32 H16 V44 H0 Z" fill="#bc5164" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
					<path d="M4 32 V44 M8 32 V44 M12 32 V44" stroke="#74404c" strokeWidth="0.8" />
					<path d="M16 34 H22 L25.5 38 H28 V44 H16 Z" fill="#f0b83c" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
					<path d="M18 35.8 H21.4 L23.6 38.4 H18 Z" fill="#fff" stroke={INK} strokeWidth="0.8" />
					<circle cx="6" cy="45" r="2.9" fill="#fff" stroke={INK} strokeWidth="1.8" />
					<circle cx="22" cy="45" r="2.9" fill="#fff" stroke={INK} strokeWidth="1.8" />
				</g>
			</svg>
		</span>
	);
}
