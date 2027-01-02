import { useState } from 'react';
import CopyButton from './CopyButton';
import b from '../shared/Buttons.module.css';
import s from './Contact.module.css';

const ROLES = ['a data analyst', 'a business analyst', 'a data scientist', 'an analytics engineer', 'an applied AI engineer', 'a designer', 'someone else'];

// eslint-disable-next-line @next/next/no-img-element -- drawn at size by design/last-draft/install.js
export const Paper = ({ name, className }) => <img src={`/contact/${name}.webp`} alt="" loading="lazy" decoding="async" className={className} />;

// The letter as plain text. A blank left empty drops its sentence.
function compose({ name, team, role, question }) {
	const from = [name && `My name is ${name}`, team && `${name ? '' : 'I’m writing '}from ${team}`].filter(Boolean).join(', ');
	const lines = [from && `${from}.`, `We’re looking for ${role}.`, question && `What we’re trying to figure out: ${question}`].filter(Boolean);
	return ['Dear Sreekaran,', ...lines, name || ''].filter(Boolean).join('\n\n');
}

// A letter already started: the visitor fills the blanks, and it opens in
// their own email app. Nothing typed here is sent or saved by this site.
function LetterToMe({ email }) {
	const [blanks, setBlanks] = useState({ name: '', team: '', role: ROLES[0], question: '' });
	const fill = (key) => ({ value: blanks[key], onChange: (event) => setBlanks({ ...blanks, [key]: event.target.value }) });
	const letter = compose({ ...blanks, name: blanks.name.trim(), team: blanks.team.trim(), question: blanks.question.trim() });
	const subject = blanks.role === 'someone else' ? 'A role on our team' : `We’re looking for ${blanks.role}`;

	return (
		<div className={s.letter}>
			<Paper name="sheet" className={s.sheet} />
			<p>Dear Sreekaran,</p>
			<p>
				My name is <span><input {...fill('name')} aria-label="Your name" placeholder="your name" autoComplete="name" maxLength={80} className={s.blank} />,</span>{' '}
				from <span><input {...fill('team')} aria-label="Your company or team" placeholder="your team" autoComplete="organization" maxLength={80} className={s.blank} />.</span>
			</p>
			<p>
				We’re looking for{' '}
				<span><select {...fill('role')} aria-label="The role" className={s.blank}>
					{ROLES.map((role) => <option key={role}>{role}</option>)}
				</select>.</span>
			</p>
			<label>
				What we’re trying to figure out:
				<textarea {...fill('question')} placeholder="the question nobody has answered yet" rows={1} maxLength={600} className={s.blank} />
			</label>
			<p className={`${b.buttons} ${s.send}`}>
				<a className={`${b.button} ${b.main}`} href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(letter)}`}>Open it in my email</a>
				<CopyButton text={letter} className={b.quiet}>Copy the letter</CopyButton>
			</p>
			<p className={s.note}>Nothing is sent until you send it.</p>
		</div>
	);
}

export default LetterToMe;
