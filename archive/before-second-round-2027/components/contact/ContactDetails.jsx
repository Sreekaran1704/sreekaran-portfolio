import AskMe from './AskMe';
import CopyButton from './CopyButton';
import LetterToMe, { Paper } from './LetterToMe';
import { EMAIL } from '../../data/contact';
import SocialIcons from '../shared/SocialIcons';
import b from '../shared/Buttons.module.css';
import p from '../shared/Paper.module.css';
import s from './Contact.module.css';

// A letter to me, already started. Below it, Ask Me for a reader who isn't ready to write.
export default function ContactDetails() {
	return (
		<div className={`${p.paper} ${s.contact}`}>
			<div className={`${p.screen} ${s.screen}`}>
				<div className={p.frame}>
					<Paper name="plane" className={s.plane} />
					<LetterToMe email={EMAIL} />
					<Paper name="pen" className={s.pen} />
				</div>
				<div className={`${p.words} ${s.words}`}>
					<h2 className={p.slug}>Contact</h2>
					<h3 className={p.big}>Your turn to write</h3>
					<p className={p.text}>I’ve started the letter. You only need to fill in the blanks.</p>
				</div>
				<div className={s.ways}>
					<p className={p.links}>
						<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
					</p>
					<p className={b.buttons}>
						<SocialIcons email={false} />
						<CopyButton text={EMAIL} className={b.quiet}>Copy my email</CopyButton>
					</p>
				</div>
			</div>
			<AskMe />
		</div>
	);
}
