import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { EMAIL, GITHUB, LINKEDIN } from '../../data/contact';
import b from './Buttons.module.css';

// Square buttons with the marks people already know. The name shows on hover and is read out by screen readers.
export default function SocialIcons({ email = true }) {
	return (
		<>
			<a className={`${b.button} ${b.icon}`} href={LINKEDIN} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn (opens in a new tab)"><FaLinkedinIn aria-hidden="true" /></a>
			<a className={`${b.button} ${b.icon}`} href={GITHUB} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub (opens in a new tab)"><FaGithub aria-hidden="true" /></a>
			{email && <a className={`${b.button} ${b.icon}`} href={`mailto:${EMAIL}`} title="Email" aria-label="Email me"><FaEnvelope aria-hidden="true" /></a>}
		</>
	);
}
