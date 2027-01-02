import Image from 'next/image';
import { resumePdf } from '../../data/resume';
import SocialIcons from '../shared/SocialIcons';
import b from '../shared/Buttons.module.css';
import p from '../shared/Paper.module.css';
import s from './Byline.module.css';

// Who made this: my photo, one line, and where to find me. My name is already in the menu, so here only screen readers get it.
export default function Byline() {
	return (
		<div className={`${p.paper} ${s.byline}`}>
			<div className={`${p.screen} ${s.screen}`}>
				<div className={s.photo}>
					<Image src="/images/sreekaran_profile.jpg" alt="Me, laughing, in glasses and a cream jacket" fill sizes="(max-width: 1000px) 100vw, 60vw" />
				</div>
				<div className={`${p.words} ${s.words}`}>
					<h1 className="sr-only">Sreekaran Reddy</h1>
					<h2 className={p.big}>The good part is usually in the second look.</h2>
					<p className={`${p.text} ${s.story}`}>The first look gave me a near-perfect forecast. The second found the mistake behind it. Most of my projects started that way.</p>
					<p className={`${p.text} ${s.more}`}>I’m a data analyst and data scientist. I like making things too, so you’ll also find apps and redesigns here.</p>
					<p className={`${p.text} ${s.facts}`}>Looking for data, applied AI and design roles, anywhere in the US. <br />M.S. in Computer Science, 3.97&nbsp;GPA.</p>
					<p className={`${b.buttons} ${s.buttons}`}>
						<a className={`${b.button} ${b.main}`} href={resumePdf} target="_blank" rel="noreferrer" aria-label="See my resume, a PDF (opens in a new tab)">See my resume</a>
						<SocialIcons />
					</p>
				</div>
			</div>
		</div>
	);
}
