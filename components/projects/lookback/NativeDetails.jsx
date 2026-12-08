import { useEffect, useRef } from 'react';
import { addDays, displayDate, MONTHS, parseDate } from './lib';
import { defaultPortrait, FilmPortrait } from './portrait';
import { type, useTheme } from './theme';
import { Icon, Texture } from './ui';

export function DeskCard({ children, className = '' }) {
	const { card, colors } = useTheme();
	return (
		<div className={`lb-desk-card ${className}`} style={{ '--lb-card-bg': card.bg, '--lb-card-ink': card.ink, '--lb-card-muted': card.muted, '--lb-card-gilt': colors.gilt }}>
			<Texture kind="leather" opacity={0.12} radius={12} />
			<div className="lb-desk-card-body">{children}</div>
		</div>
	);
}

export function HomeGreeting({ today, profile, onOpen }) {
	const { colors } = useTheme();
	const { day, month } = parseDate(today);
	const hour = new Date().getHours();
	const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
	return (
		<header className="lb-home-greeting">
			<div>
				<h2 style={{ ...type.title, fontStyle: 'normal', color: colors.giltBright }}>{day} {MONTHS[month - 1]}</h2>
				<p suppressHydrationWarning style={{ ...type.caption, color: colors.onDeskMuted }}>{greeting}{profile.name ? `, ${profile.name}` : ''}</p>
			</div>
			<button type="button" onClick={onOpen} aria-label="Open your profile">
				<FilmPortrait portrait={profile.portrait ?? defaultPortrait(profile.name || 'you')} size={72} hole={colors.desk} />
			</button>
		</header>
	);
}

export function KeepsakeObject({ month, year, days, recorded, portrait, size = 136 }) {
	const { colors } = useTheme();
	const kind = (month - 1) % 3;
	return (
		<div className={`lb-keepsake-object lb-keepsake-${kind}`} style={{ '--lb-object-size': `${size}px` }} aria-hidden="true">
			{kind === 2 ? <FilmPortrait portrait={portrait ?? defaultPortrait('you')} size={size * 0.61} bare hole={colors.desk} /> : null}
			{kind === 1 ? <div className="lb-keepsake-clock"><i /><i /></div> : null}
			{kind === 0 ? <strong>{year}</strong> : null}
			{Array.from({ length: days }, (_, index) => {
				const angle = (index / days - 0.25) * Math.PI * 2;
				const left = Math.round(5000 + Math.cos(angle) * 4200) / 100;
				const top = Math.round(4900 + Math.sin(angle) * 4200) / 100;
				return <span key={index} className={recorded.has(index + 1) ? 'is-written' : ''} style={{ left: `${left}%`, top: `${top}%` }} />;
			})}
		</div>
	);
}

export function streakCounts(dates, today) {
	const sorted = [...new Set(dates)].filter((date) => date <= today).sort();
	let longest = 0;
	let previous;
	let run = 0;
	for (const date of sorted) {
		run = previous && addDays(previous, 1) === date ? run + 1 : 1;
		longest = Math.max(longest, run);
		previous = date;
	}
	return { longest, current: previous === today || previous === addDays(today, -1) ? run : 0 };
}

export function HomeStreak({ app }) {
	const strip = useRef(null);
	const { colors } = useTheme();
	const { year, month } = parseDate(app.today);
	const byDay = new Map(app.entries.map((entry) => [entry.localDate, entry]));
	const { current, longest } = streakCounts([...byDay.keys()], app.today);
	const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
	const recorded = new Set(app.entries.filter((entry) => entry.localDate.startsWith(app.today.slice(0, 7))).map((entry) => parseDate(entry.localDate).day));
	const recent = Array.from({ length: 30 }, (_, index) => addDays(app.today, index - 29));
	useEffect(() => {
		if (strip.current) strip.current.scrollLeft = strip.current.scrollWidth;
	}, []);
	return (
		<DeskCard className="lb-streak">
			<div className="lb-streak-title">
				<div>
					<p className="lb-native-stamp">Writing streak</p>
					<p><strong>{current}</strong> {current === 1 ? 'day' : 'days'} in a row</p>
					<p className="lb-streak-caption">Your best · {longest} {longest === 1 ? 'day' : 'days'}</p>
				</div>
				<button type="button" aria-label="See your keepsakes" onClick={() => app.go({ name: 'keepsakes' })}>
					<KeepsakeObject month={month} year={year} days={days} portrait={app.profile.portrait} recorded={recorded} size={57} />
					<span className="lb-native-stamp">{recorded.size} of {days}</span>
				</button>
			</div>
			<div className="lb-streak-strip" ref={strip} data-hold-pager>
				{recent.map((date) => {
					const entry = byDay.get(date);
					const isToday = date === app.today;
					return (
						<button type="button" key={date} disabled={!entry && !isToday} aria-label={entry ? `Open ${displayDate(date)}` : displayDate(date)} onClick={() => app.go(entry ? { name: 'memory', id: entry.id } : { name: 'entry' })}>
							<span>{'SMTWTFS'[new Date(`${date}T12:00:00Z`).getUTCDay()]}</span>
							<span className={entry ? 'is-written' : isToday ? 'is-today' : ''} style={{ '--lb-coin-edge': colors.gilt }}>{isToday && !entry ? '+' : parseDate(date).day}</span>
						</button>
					);
				})}
			</div>
		</DeskCard>
	);
}

export function NativeSearchButton({ onClick, scoped = false }) {
	const { bar } = useTheme();
	return (
		<button className={`lb-native-search${scoped ? ' is-scoped' : ''}`} type="button" onClick={onClick} aria-label="Find a page" style={{ background: bar.bg, color: bar.ink }}>
			<Icon name="search" size={21} color={bar.ink} />
		</button>
	);
}
