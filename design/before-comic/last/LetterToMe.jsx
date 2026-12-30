import { useState } from 'react';
import { FiMail } from 'react-icons/fi';
import CopyButton from './CopyButton';
import s from './Contact.module.css';

const ROLES = ['a data analyst', 'a business analyst', 'a data scientist', 'an analytics engineer', 'an applied AI engineer', 'a designer', 'someone else'];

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
			<svg viewBox="0 0 92 108" className={s.stamp} aria-hidden="true">
				<rect x="4" y="4" width="84" height="100" className={s.perf} />
				<rect x="12" y="12" width="68" height="84" className={s.face} />
				<path d="M20 56L72 30 56 78 45 63zM45 63L72 30M45 63l-1 14 6-7" className={s.plane} />
			</svg>
			<p className={s.dear}>Dear Sreekaran,</p>
			<p>
				My name is <input {...fill('name')} aria-label="Your name" placeholder="your name" autoComplete="name" maxLength={80} className={s.blank} />,
				{' '}from <input {...fill('team')} aria-label="Your company or team" placeholder="your team" autoComplete="organization" maxLength={80} className={s.blank} />.
			</p>
			<p>
				We’re looking for{' '}
				<select {...fill('role')} aria-label="The role" className={s.blank}>
					{ROLES.map((role) => <option key={role}>{role}</option>)}
				</select>.
			</p>
			<label>
				What we’re trying to figure out:
				<textarea {...fill('question')} placeholder="the question nobody has answered yet" rows={2} maxLength={600} className={s.blank} />
			</label>
			<p className={s.send}>
				<a className="np-btn" href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(letter)}`}>
					<FiMail aria-hidden="true" /> Open it in my email
				</a>
				<CopyButton text={letter}>Copy the letter</CopyButton>
			</p>
			<p className={s.note}>It opens in your own email app. Nothing is sent until you send it.</p>
		</div>
	);
}

export default LetterToMe;
