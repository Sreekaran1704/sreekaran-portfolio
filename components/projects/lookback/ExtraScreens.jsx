import { useState } from 'react';
import { displayDate, groupByMonth, MONTHS, parseDate, shiftYears } from './lib';
import { Dock } from './screens';
import { mixHex, type, useTheme } from './theme';
import { DeskCard, KeepsakeObject, streakCounts } from './NativeDetails';
import { Photo } from './pieces';
import { CardTitle, Help, Icon, Page, PageFooter, PageHeader, Panel, PillButton, Row } from './ui';

function BackDock({ app, actions = [] }) {
	return <Dock actions={[{ key: 'back', icon: 'back', label: 'Back', onPress: app.back }, ...actions]} />;
}

function OpenRow({ label, onClick }) {
	const { colors } = useTheme();
	return <Row label={label} onClick={onClick} divider><Icon name="forward" size={16} color={colors.ink} /></Row>;
}

export function SearchScreen({ app, year }) {
	const { colors } = useTheme();
	const [query, setQuery] = useState('');
	const [filter, setFilter] = useState('all');
	const term = query.trim().toLocaleLowerCase();
	const results = term ? [...app.entries, ...app.received].filter((entry) =>
		(!year || parseDate(entry.localDate).year === year) && (filter === 'all' || entry[filter]) &&
		[entry.text, entry.reply, entry.voice?.title, entry.from, displayDate(entry.localDate), MONTHS[parseDate(entry.localDate).month - 1], ...(entry.chatExcerpts ?? []).map((excerpt) => excerpt.text)]
			.some((value) => value?.toLocaleLowerCase().includes(term)),
	) : [];
	return (
		<>
			<Page bar="dock" gap={20}>
				<PageHeader title="Find a page" subtitle="A word, a name, a month" emblem={false} />
				<Panel>
					<input className="lb-extra-field" type="search" aria-label="Search diary" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="A word, a name, a month" style={{ color: colors.ink, borderColor: colors.ruleLine }} />
					<div className="lb-extra-filters" role="group" aria-label="Memory type">
						{[['all', 'All'], ['photo', 'Photos'], ['voice', 'Voice']].map(([key, label]) => (
							<button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)} style={{ color: colors.ink, borderColor: colors.ruleLine }}>{label}</button>
						))}
					</div>
				</Panel>
				{term ? <p role="status" style={{ ...type.caption, color: colors.onDesk }}>{results.length} {results.length === 1 ? 'page' : 'pages'} found</p> : null}
				{results.map((entry) => (
					<Panel key={entry.id}>
						<Help>{displayDate(entry.localDate)}{entry.from ? ` · ${entry.from}` : ''}</Help>
						<OpenRow label={entry.text || entry.voice?.title || 'A diary page'} onClick={() => app.go({ name: 'memory', id: entry.id })} />
					</Panel>
				))}
				<PageFooter label="little things, found again" />
			</Page>
			<BackDock app={app} />
		</>
	);
}

function CalendarMonth({ app, year, month, entries }) {
	const theme = useTheme();
	const dates = new Map(entries.map((entry) => [parseDate(entry.localDate).day, entry]));
	const offset = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
	const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
	const tone = theme.year(year);
	const current = parseDate(app.today);
	return (
		<DeskCard>
			<details className="lb-calendar-month" open>
				<summary><Icon name="forward" size={14} /><span className="lb-native-stamp">{MONTHS[month - 1]}</span><em>{entries.length ? `${entries.length} ${entries.length === 1 ? 'page' : 'pages'}` : 'no pages'}</em></summary>
				<div className="lb-extra-calendar" style={{ '--calendar-leather': mixHex(tone.primary, tone.ink, 0.42) }}>
					{'SMTWTFS'.split('').map((day, index) => <span className="lb-calendar-weekday" key={index}>{day}</span>)}
					{Array.from({ length: offset }, (_, index) => <span key={`empty-${index}`} />)}
					{Array.from({ length: days }, (_, index) => {
						const day = index + 1;
						const entry = dates.get(day);
						const isToday = year === current.year && month === current.month && day === current.day;
						return entry ? (
							<button key={day} type="button" aria-label={`Open the page from ${displayDate(entry.localDate)}`} onClick={() => app.go({ name: 'memory', id: entry.id })}>
								{entry.photo ? <Photo photo={entry.photo} /> : null}<span>{day}</span>
							</button>
						) : <span className="lb-extra-day" key={day} aria-current={isToday ? 'date' : undefined}>{day}</span>;
					})}
				</div>
			</details>
		</DeskCard>
	);
}

export function CalendarScreen({ app, year }) {
	const entries = app.entries.filter((entry) => parseDate(entry.localDate).year === year);
	const months = groupByMonth(entries);
	const current = parseDate(app.today);
	const last = year < current.year ? 12 : current.month;
	const first = months[0]?.month ?? last;
	const best = [...months].sort((a, b) => b.entries.length - a.entries.length)[0];
	const { longest } = streakCounts(entries.map((entry) => entry.localDate), app.today);
	return (
		<>
			<Page bar="dock" gap={18}>
				<PageHeader title={String(year)} subtitle="every day you wrote, bound in gold" emblem={false} />
				<DeskCard>
					<dl className="lb-year-numbers">
						{[['Pages', entries.length], ['Longest run', longest], ['Best month', best ? MONTHS[best.month - 1].slice(0, 3) : '—']].map(([label, value]) => (
							<div key={label}><dt className="lb-native-stamp">{label}</dt><dd>{value}</dd></div>
						))}
					</dl>
				</DeskCard>
				{Array.from({ length: last - first + 1 }, (_, index) => last - index).map((month) => (
					<CalendarMonth key={month} app={app} year={year} month={month} entries={months.find((group) => group.month === month)?.entries ?? []} />
				))}
				<PageFooter label="a year of little marks" />
			</Page>
			<BackDock app={app} />
		</>
	);
}

export function ReviewScreen({ app, year }) {
	const { colors } = useTheme();
	const entries = app.entries.filter((entry) => parseDate(entry.localDate).year === year);
	const [page, setPage] = useState(0);
	const memory = entries[page - 1];
	return (
		<>
			<Page bar="dock" gap={24}>
				<PageHeader title={`Your ${year}`} subtitle="A year of little things" emblem={false} />
				<DeskCard>
					<div className="lb-keepsake-content">
						{memory?.photo ? <div className="lb-review-photo"><Photo photo={memory.photo} /></div> : null}
						<p className="lb-native-stamp">{memory ? displayDate(memory.localDate) : `${entries.length} pages`}</p>
						<h3 style={{ ...type.heading, color: colors.giltBright }}>{memory ? memory.text || 'A page from the year' : `A little of ${year}`}</h3>
						{memory ? <PillButton label="Read the page" onClick={() => app.go({ name: 'memory', id: memory.id })} /> : null}
					</div>
				</DeskCard>
			</Page>
			<BackDock app={app} actions={[
				{ key: 'previous', icon: 'back', label: 'Previous', disabled: page === 0, onPress: () => setPage((value) => value - 1) },
				{ key: 'next', icon: 'forward', label: 'Next', disabled: page === entries.length, onPress: () => setPage((value) => value + 1) },
			]} />
		</>
	);
}

const KEEPSAKE_NAMES = ['Gilt diary', 'Mantel clock', 'Portrait frame'];

function monthKeepsake(date, entries) {
	const [year, month] = date.split('-').map(Number);
	const recorded = new Set(entries.filter((entry) => entry.localDate.startsWith(date)).map((entry) => parseDate(entry.localDate).day));
	const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
	return { year, month, recorded, days, title: KEEPSAKE_NAMES[(month - 1) % KEEPSAKE_NAMES.length] };
}

export function KeepsakesScreen({ app }) {
	const { colors } = useTheme();
	const currentMonth = app.today.slice(0, 7);
	const [selected, setSelected] = useState(currentMonth);
	const { year, month, recorded, days, title } = monthKeepsake(selected, app.entries);
	const rest = [...new Set(app.entries.map((entry) => entry.localDate.slice(0, 7)))].filter((date) => date !== selected);
	return (
		<>
			<Page bar="dock" gap={22}>
				<PageHeader title="Keepsakes" subtitle="One a month, a part for every day you write" />
				<DeskCard>
					<div className="lb-keepsake-content">
						<p className="lb-native-stamp">{MONTHS[month - 1]} · {selected === currentMonth ? 'In the making' : year}</p>
						<KeepsakeObject year={year} month={month} days={days} recorded={recorded} portrait={app.profile.portrait} />
						<h3 style={{ ...type.heading, color: colors.giltBright }}>{title}</h3>
						<p role="status">{recorded.size} of {days} pieces in place</p>
						{selected === currentMonth ? <p>Next month: {KEEPSAKE_NAMES[month % KEEPSAKE_NAMES.length].toLowerCase()}</p> : <PillButton label="This month" onClick={() => setSelected(currentMonth)} />}
					</div>
				</DeskCard>
				<div className="lb-keepsake-grid">
					{rest.map((date) => {
						const item = monthKeepsake(date, app.entries);
						return (
							<DeskCard key={date}>
								<button className="lb-keepsake-content" type="button" onClick={(event) => {
									setSelected(date);
									event.currentTarget.closest('.lb-scroll')?.scrollTo({ top: 0, behavior: 'auto' });
								}}>
									<KeepsakeObject {...item} portrait={app.profile.portrait} size={60} />
									<span>{MONTHS[item.month - 1]} {item.year}</span>
								</button>
							</DeskCard>
						);
					})}
				</div>
				<PageFooter label="the keepsakes · one for every month" />
			</Page>
			<BackDock app={app} />
		</>
	);
}

export function FutureScreen({ app }) {
	const { colors } = useTheme();
	const sample = { id: 'sample-future', opensOn: app.today, text: 'I hope you kept making time for the little things that made you feel like yourself.' };
	return (
		<>
			<Page bar="dock" gap={20}>
				<PageHeader title="Future you" subtitle="Letters sealed for a day to come" emblem={false} />
				{[sample, ...app.futureLetters].map((letter) => (
					<Panel key={letter.id}>
						<CardTitle icon="mail" title={letter.id === sample.id ? 'A sample letter' : 'Dear future me'} />
						<Help>{letter.opensOn <= app.today ? 'Ready to open' : `Sealed until ${displayDate(letter.opensOn)}`}</Help>
						{letter.opensOn <= app.today ? <OpenRow label="Open the letter" onClick={() => app.go({ name: 'future-letter', letter })} /> : null}
					</Panel>
				))}
				<PageFooter label="you · letters to future you" />
			</Page>
			<BackDock app={app} actions={[{ key: 'write', icon: 'pencil', label: 'New letter', tint: colors.gilt, onPress: () => app.go({ name: 'future-compose' }) }]} />
		</>
	);
}

export function FutureComposeScreen({ app }) {
	const { colors } = useTheme();
	const [text, setText] = useState('');
	const [opensOn, setOpensOn] = useState(shiftYears(app.today, 1));
	const canSeal = Boolean(text.trim() && opensOn > app.today);
	return (
		<>
			<Page bar="dock" gap={20}>
				<PageHeader title="Dear future me" subtitle="A letter only the future you can open" emblem={false} />
				<Panel>
					<label style={{ ...type.label, color: colors.ink }}>
						Open on
						<input className="lb-extra-field" type="date" min={app.tomorrow} value={opensOn} onChange={(event) => setOpensOn(event.target.value)} style={{ color: colors.ink, borderColor: colors.ruleLine }} />
					</label>
					<textarea className="lb-extra-field lb-extra-letter" aria-label="Your letter" rows={7} placeholder="What would you like to remember?" value={text} maxLength={2000} onChange={(event) => setText(event.target.value)} style={{ ...type.hand, color: colors.ink, borderColor: colors.ruleLine }} />
				</Panel>
			</Page>
			<BackDock app={app} actions={[{
				key: 'seal', icon: 'mail', label: 'Seal letter', disabled: !canSeal, tint: colors.gilt,
				onPress: () => {
					if (!canSeal) return;
					app.sealLetter(text.trim(), opensOn);
					app.back();
				},
			}]} />
		</>
	);
}

export function FutureLetterScreen({ app, letter }) {
	const { colors } = useTheme();
	return (
		<>
			<Page bar="dock" gap={20}>
				<PageHeader title="Dear future me" subtitle={displayDate(letter.opensOn)} emblem={false} />
				<Panel><p style={{ ...type.hand, color: colors.ink, whiteSpace: 'pre-wrap' }}>{letter.text}</p></Panel>
			</Page>
			<BackDock app={app} />
		</>
	);
}
