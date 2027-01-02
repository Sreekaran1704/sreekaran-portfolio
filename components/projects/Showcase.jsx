import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import b from '../shared/Buttons.module.css';
import { FiveModels, Ratings } from './LightCharts';
import s from './LightStory.module.css';

const ConnectHeadDemo = dynamic(() => import('./ConnectHeadDemo'));
const NothingTry = dynamic(() => import('./NothingTry'));

// A film that plays where it stands. Nothing is asked of YouTube until play is pressed.
function Film({ id, title, poster, caption, tall }) {
	const [playing, setPlaying] = useState(false);
	return (
		<figure className={s.film} data-tall={tall}>
			{playing ? (
				<iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`} title={title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
			) : (
				<button type="button" aria-label={`Play ${title}`} onClick={() => setPlaying(true)}>
					<Image src={poster} alt="" width={1280} height={720} sizes="(max-width: 760px) 92vw, 740px" />
					<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" /><path d="M26 21v22l18-11Z" /></svg>
				</button>
			)}
			<figcaption>{caption}</figcaption>
		</figure>
	);
}

// A site of mine, running right here in the page. Until it is pressed the page scrolls past it as past a picture,
// and it lets go again when the mouse leaves or something else is pressed.
// `poster` is for a demo that sleeps or has few places: a real picture first, and nothing is loaded before the press.
function Site({ src, name, open, poster, action = 'Use it right here', children }) {
	const box = useRef(null);
	const frame = useRef(null);
	const [loaded, setLoaded] = useState(!poster);
	const [live, setLive] = useState(false);
	useEffect(() => {
		if (!live) return undefined;
		frame.current.focus({ preventScroll: true });
		const away = (e) => { if (!box.current.contains(e.target)) setLive(false); };
		document.addEventListener('pointerdown', away);
		return () => document.removeEventListener('pointerdown', away);
	}, [live]);
	const use = () => { setLoaded(true); setLive(true); };
	return (
		<figure ref={box} className={s.site}>
			<p className={b.buttons}>{live ? <button type="button" className={b.button} onClick={() => setLive(false)}>Done, back to the page</button> : <button type="button" className={`${b.button} ${b.main}`} aria-label={`${action}: ${name}`} onClick={use}>{action}</button>}</p>
			<div className={s.window} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setLive(false); }}>
				{loaded ? <iframe ref={frame} src={src} title={name} loading="lazy" allow="clipboard-write" tabIndex={live ? undefined : -1} /> : <Image src={poster.src} alt={poster.alt} width={poster.width} height={poster.height} sizes="(max-width: 760px) 92vw, 82vw" />}
				{/* The picture or the sleeping page can be pressed too. The button above says so, and is the one for the keyboard. */}
				{!live && <div className={s.press} aria-hidden="true" onClick={use} />}
			</div>
			<figcaption>{children} <a href={open || src} target="_blank" rel="noopener noreferrer">Open it in its own tab</a></figcaption>
		</figure>
	);
}

// What the insurance service takes and what it sends back. The page is the service's own template (templates/vehicledata.html), with example values.
const Service = () => (
	<div className={s.pair} data-proof="">
		<figure><Image src="/images/vehicle-insurance/form.webp" alt="The service’s own page, called Vehicle Insurance Prediction: 11 fields such as age, driving license, vehicle age and vehicle damage, with example answers, and a Predict button" width={810} height={1653} sizes="(max-width: 760px) 78vw, 340px" /></figure>
		<div>
			<h3>11 facts go in</h3>
			<p>The customer, the vehicle and the policy. This is the service’s own page, with example answers filled in.</p>
			<h3>One line comes out</h3>
			<p className={s.answer}><code>Response-Yes</code> <span>or</span> <code>Response-No</code></p>
			<p>Yes means the model expects this customer to want the insurance. Another program can send the same 11 facts and get the same line back.</p>
		</div>
	</div>
);

// What can be seen, watched or used, by project. `proof` is a picture or a chart: the long version opens with it. `top` is in the page's own type; `demo` brings its own styles.
const SHOWS = {
	'lookback-daily-memory-journal': {
		title: 'Watch the film',
		top: <Film id="cGzIGfsKQNk" title="the launch film" poster="/images/lookback/video-poster.jpg" caption="The launch film, 45 seconds, from when the app was called LookBack." />,
	},
	'fanhouse-membership-analysis': {
		title: 'Play with the numbers',
		top: <Site src="https://sreekaran1704.github.io/fanhouse-casestudy-membership-/" name="the live FanHouse study">The live version of the study.</Site>,
	},
	'nothing-x-one-handed-redesign': { demo: <NothingTry /> },
	'dialhack-cmf-buds-dial': {
		title: 'See it working',
		top: (
			<div className={s.pair}>
				<Film id="_twMtW1LKRM" title="DialHack in 30 seconds" poster="/images/dialhack/video-poster.jpg" caption="DialHack in 30 seconds." tall />
				<figure>
					<Image src="/images/dialhack/dial-light.jpg" alt="The app’s Dial page: the current mode, a live dial face and a status report" width={1600} height={1112} sizes="(max-width: 760px) 92vw, 56vw" />
					<figcaption>The app, with the dial live on screen. Demo data.</figcaption>
				</figure>
			</div>
		),
	},
	photocull: {
		title: 'Try it here',
		top: <Site src="https://cameraai-sree.streamlit.app/?embed=true" open="https://cameraai-sree.streamlit.app/" name="the PhotoCull web demo" action="Open the live demo" poster={{ src: '/images/photocull/demo.webp', alt: 'The PhotoCull demo comparing two sample photos of a coffee and a croissant. The sharp one scores 0.701 and the blurred one 0.427, with a warning for low sharpness.', width: 1468, height: 968 }}>A real result from the demo, on its own AI-made sample photos: 0.701 for the sharp one, 0.427 for the blurred one. The live demo sleeps when nobody’s around, so it may ask you to wake it. It holds four people at a time.</Site>,
	},
	'connect-head-sony-ult-wear': {
		title: 'Go on, press something',
		line: 'A working copy of both apps, with sample music. You don’t need the headphones.',
		demo: <div className="reader"><ConnectHeadDemo /></div>,
	},
	'market-pulse-job-market-intelligence': {
		title: 'Here it is, live',
		top: <Site src="https://market-pulse-tp0p.onrender.com/" name="the live Market Pulse site" action="Open the live site" poster={{ src: '/images/market-pulse/live.webp', alt: 'Two charts from the live Market Pulse site: active listings for each kind of job over 30 days, and the skills mentioned most, led by machine learning, Power BI and Tableau.', width: 2200, height: 1170 }}>Two of its charts on January 1, 2027, counting every kind of job. The live site sleeps when nobody’s around, so it can take up to a minute to wake up.</Site>,
	},
	'vehicle-insurance-eligibility-mlops-pipeline': { title: 'What goes in, what comes out', proof: true, top: <Service /> },
	'recommenderx-cloud-movie-recommendation-saas': { title: 'How it picks your next film', proof: true, top: <Ratings /> },
	'student-success-prediction': { title: 'The model that knew them by heart', proof: true, top: <FiveModels /> },
};

const showOf = (story) => SHOWS[story.url.split('/').pop()];
export const proofOf = (story) => (showOf(story)?.proof ? showOf(story).top : null);

// The same on the short and the long version, so nobody has to go looking for it.
export default function Showcase({ story, long }) {
	const show = showOf(story);
	if (!show || (long && show.proof)) return null;
	const { title, line, top, demo } = show;
	return (
		<section id="demo" className={s.show} aria-label={title || 'Try it'}>
			{title && <div className={`${s.light} ${s.head}`}><h2>{title}</h2>{line && <p>{line}</p>}{top}</div>}
			{demo && <div className={s.demo}>{demo}</div>}
		</section>
	);
}
