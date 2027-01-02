import Link from 'next/link';
import PagesMetaHead from '../components/PagesMetaHead';
import b from '../components/shared/Buttons.module.css';
import s from '../components/projects/LightStory.module.css';

// A page that isn't here: say so, and give two ways on.
export default function NotFound() {
	return (
		<div className={`${s.light} ${s.long} ${s.lost}`}>
			<PagesMetaHead title="Page not found | Sreekaran Reddy" />
			<h1>This page isn’t here</h1>
			<p className={s.intro}>The link may have a typo, or I may have moved the page. My work is still where it was.</p>
			<p className={`${b.buttons} ${s.ways}`}>
				<Link href="/#projects" className={`${b.button} ${b.main}`}>See my projects</Link>
				<Link href="/" className={b.quiet}>Go to the front page</Link>
			</p>
		</div>
	);
}
