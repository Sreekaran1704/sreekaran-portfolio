import { FiGithub, FiLinkedin } from 'react-icons/fi';
import AskTheDesk from '../home/AskTheDesk';
import SectionHead from '../shared/SectionHead';
import CopyButton from './CopyButton';
import LetterToMe from './LetterToMe';
import s from './Contact.module.css';

const EMAIL = 'sreekaran.2021@gmail.com';

const Out = ({ href, children }) => <a className="np-btn is-reach" href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in a new tab)</span></a>;

function ContactDetails() {
	return (
		<div className="np-wrap np-section">
			<SectionHead
				section="Section G · Letters"
				page="Page G1"
				title="Your turn to write"
				dek="I’ve started the letter. You only need to fill in the blanks."
			/>

			<div className={s.desk}>
				<LetterToMe email={EMAIL} />

				<div className={s.ways}>
					<div>
						<h3>Not a letter person?</h3>
						<p>Say hi on LinkedIn. One line is plenty.</p>
						<Out href="https://www.linkedin.com/in/sree1704"><FiLinkedin aria-hidden="true" /> <span><span className={s.wide}>Connect on </span>LinkedIn</span></Out>
					</div>
					<div>
						<h3>Want to see the code?</h3>
						<p>It’s on my GitHub, if you’d like a look around.</p>
						<Out href="https://github.com/Sreekaran1704"><FiGithub aria-hidden="true" /> <span><span className={s.wide}>Browse my </span>GitHub</span></Out>
					</div>
					<div>
						<h3>Just the address?</h3>
						<p><span className={s.wide}>Lettersplus takes a year to answer. I’m quicker.</span><a className={s.address} href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
						<CopyButton text={EMAIL}>Copy <span className={s.wide}>address</span><span className={s.slim}>email</span></CopyButton>
					</div>
				</div>
			</div>

			<AskTheDesk />
		</div>
	);
}

export default ContactDetails;
