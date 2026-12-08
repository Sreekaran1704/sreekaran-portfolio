import { useEffect, useRef, useState } from 'react';
import { displayDate, formatVoiceMs, hashString, useVoicePlayer } from './lib';
import { DeskCard } from './NativeDetails';
import { Photo } from './pieces';
import { Dock, PersonSeal, useRecorder } from './screens';
import { mixHex, type, useTheme } from './theme';
import { Icon, Page, PageFooter, PageHeader, Panel, PillButton, Texture } from './ui';

const SAMPLE_TRACKS = ['Streetlights', 'The walk home', 'December rain'];
const REACTIONS = [
	['❤️', 'Heart'], ['😂', 'Laugh'], ['😮', 'Surprised'],
	['😢', 'Sad'], ['😍', 'Love'], ['👍', 'Thumbs up'],
];

function RoundButton({ icon, label, onClick, submit, filled, disabled }) {
	const { colors } = useTheme();
	return (
		<button type={submit ? 'submit' : 'button'} className="lb-chat-round" aria-label={label} onClick={onClick} disabled={disabled}
			style={{ background: filled ? colors.ink : `${colors.ink}12`, color: filled ? colors.panel : colors.ink }}>
			<Icon name={icon} size={19} />
		</button>
	);
}

function Overlay({ label, onClose, children, kind = '' }) {
	const surface = useRef(null);
	useEffect(() => {
		const previous = document.activeElement;
		surface.current?.focus({ preventScroll: true });
		return () => {
			if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
		};
	}, []);
	return (
		<div className={`lb-chat-overlay ${kind}`}>
			<button className="lb-chat-veil" type="button" tabIndex={-1} aria-label={`Close ${label}`} onClick={onClose} />
			<section className="lb-chat-overlay-content" role="dialog" aria-modal="true" aria-label={label} ref={surface} tabIndex={-1}
				onKeyDown={(event) => {
					if (event.key === 'Escape') {
						event.preventDefault();
						event.stopPropagation();
						onClose();
					}
					if (event.key !== 'Tab') return;
					const controls = [...event.currentTarget.querySelectorAll('button:not(:disabled), input:not(:disabled), textarea:not(:disabled), a[href]')];
					const boundary = event.shiftKey ? controls[0] : controls.at(-1);
					if (controls.length && (document.activeElement === boundary || (event.shiftKey && document.activeElement === event.currentTarget))) {
						event.preventDefault();
						(event.shiftKey ? controls.at(-1) : controls[0]).focus();
					}
				}}>
				{children}
			</section>
		</div>
	);
}

export function ChatInbox({ app }) {
	const { bar, colors } = useTheme();
	const [addFriend, setAddFriend] = useState(false);
	return (
		<>
			<Page gap={23}>
				<PageHeader title="Chat" subtitle="your friends, and the pages between you" emblem={false} />
				<div className="lb-chat-friends">
					{app.people.map((person) => {
						const pages = app.received.filter((entry) => entry.from === person.name);
						const status = pages.length ? `${pages.length === 1 ? 'a page' : `${pages.length} pages`} · last ${displayDate(pages[0].givenOn)}` : '';
						return (
							<DeskCard key={person.name} className="lb-chat-friend-card">
								<button className="lb-chat-friend" type="button" aria-label={status ? `${person.name}: ${status}` : person.name}
									onClick={() => app.go({ name: 'chat', person })}>
									<PersonSeal {...person} size={52} />
									<span><strong style={type.print}>{person.name}</strong>{status ? <small>{status}</small> : null}</span>
									<Icon name="forward" size={17} />
								</button>
							</DeskCard>
						);
					})}
				</div>
				<PageFooter label="shared · phone to phone" />
			</Page>
			<button className="lb-native-search lb-chat-add-friend" type="button" aria-label="Add friend" aria-haspopup="dialog"
				onClick={() => setAddFriend(true)} style={{ background: bar.bg, color: bar.ink }}><Icon name="personAdd" size={21} /></button>
			{addFriend ? (
				<Overlay label="Add a friend" onClose={() => setAddFriend(false)} kind="is-add-friend">
					<DeskCard>
						<p className="lb-native-stamp" style={{ color: colors.gilt }}>Add a friend</p>
						<p className="lb-chat-friend-note">Swap codes once, then pages go phone to phone.</p>
						{[['scan', 'Scan a friend’s code'], ['qr', 'My code']].map(([icon, label]) => (
							<button className="lb-chat-menu-action" type="button" key={icon} onClick={() => {
								setAddFriend(false);
								app.toast('Friend codes are available in the Android app');
							}}><Icon name={icon} size={19} />{label}<Icon name="forward" size={15} /></button>
						))}
					</DeskCard>
				</Overlay>
			) : null}
		</>
	);
}

function AlbumArt({ title }) {
	return (
		<div className="lb-album-art" aria-hidden="true">
			<span className="lb-album-record" />
			<div><Photo photo={{ seed: hashString(title) }} /></div>
		</div>
	);
}

function Waveform({ title, start = 0, length = 60 }) {
	return (
		<div className="lb-song-wave" aria-hidden="true">
			{Array.from({ length: 33 }, (_, index) => (
				<i key={index} data-active={index >= start / 2 && index < (start + length) / 2} style={{ height: `${7 + hashString(`${title}-${index}`) % 25}px` }} />
			))}
		</div>
	);
}

function SongSheet({ name, onAdd, onClose }) {
	const { colors } = useTheme();
	const [query, setQuery] = useState('');
	const [title, setTitle] = useState('');
	const [start, setStart] = useState(0);
	const [length, setLength] = useState(10);
	const [line, setLine] = useState('');
	const clip = { title, start, length };
	const tracks = SAMPLE_TRACKS.filter((track) => track.toLowerCase().includes(query.trim().toLowerCase()));
	return (
		<Overlay label="Send a song" onClose={onClose} kind="is-song">
			<div className="lb-song-sheet" style={{ background: colors.paper, color: colors.ink }}>
				<Texture kind="paper" opacity={0.35} radius={14} />
				<div className="lb-song-content">
					<h3 style={type.heading}>{title ? `Pick your ${length} seconds` : `A song for ${name}`}</h3>
					<p style={{ ...type.small, color: colors.inkMuted }}>{title ? 'Choose how long, then slide to the part you want.' : 'Something that sounds like them, or like you two.'}</p>
					{title ? (
						<>
							<AlbumArt title={title} />
							<p className="lb-song-title" style={type.label}>{title}</p>
							<div className="lb-song-durations" role="group" aria-label="Clip length">
								{[5, 10, 15, 20, 30].map((seconds) => (
									<button key={seconds} type="button" aria-pressed={seconds === length} onClick={() => setLength(seconds)}>{seconds}s</button>
								))}
							</div>
							<label className="lb-chat-trim">
								<Waveform title={title} start={start} length={length} />
								<input type="range" min={0} max={30} value={start} aria-label="Clip start time" onChange={(event) => setStart(Number(event.target.value))} />
							</label>
							<div className="lb-chat-clip-controls">
								<p>{formatVoiceMs(start * 1000)} – {formatVoiceMs((start + length) * 1000)}</p>
								<ClipPreview key={`${title}-${start}-${length}`} clip={clip} />
							</div>
							<input className="lb-extra-field" aria-label="Add a line to the clip" placeholder="Add a line… (this one’s you)" value={line} maxLength={160} onChange={(event) => setLine(event.target.value)} />
							<div className="lb-song-actions">
								<PillButton label="Choose another" onClick={() => setTitle('')} />
								<PillButton label="Send song" icon="send" tone="dark" onClick={() => onAdd({ text: line.trim(), clip })} />
							</div>
						</>
					) : (
						<>
							{tracks.map((track) => (
								<button className="lb-song-track" type="button" key={track} onClick={() => setTitle(track)}>
									<AlbumArt title={track} />
									<span><strong style={type.label}>{track}</strong><small>Sample track</small></span>
									<Icon name="play" size={14} />
								</button>
							))}
							{!tracks.length ? <p>No sample tracks match.</p> : null}
							<input className="lb-extra-field" type="search" aria-label="Find a sample track" placeholder="Find a song…" value={query} onChange={(event) => setQuery(event.target.value)} />
							<p className="lb-chat-song-note">Sample tracks</p>
						</>
					)}
				</div>
			</div>
		</Overlay>
	);
}

function ClipPreview({ clip }) {
	const player = useVoicePlayer({ seed: hashString(clip.title), startMs: clip.start * 1000, ms: clip.length * 1000 });
	return <RoundButton icon={player.playing ? 'pause' : 'play'} label={player.playing ? 'Pause clip' : `Play ${clip.length}s clip`} onClick={player.toggle} />;
}

function SongMessage({ message }) {
	return (
		<div className="lb-chat-song-card">
			<div className="lb-chat-song-art">
				<AlbumArt title={message.clip.title} />
				<ClipPreview clip={message.clip} />
			</div>
			<p style={type.label}>{message.clip.title}</p>
			{message.text ? <p style={type.caption}>{message.text}</p> : null}
			<p className="lb-chat-song-note">{formatVoiceMs(message.clip.start * 1000)} – {formatVoiceMs((message.clip.start + message.clip.length) * 1000)} · sample track</p>
		</div>
	);
}

function VoiceMessage({ voice }) {
	const player = useVoicePlayer(voice);
	return (
		<div className="lb-chat-voice">
			<RoundButton icon={player.playing ? 'pause' : 'play'} label={player.playing ? 'Pause voice message' : 'Play voice message'} onClick={player.toggle} filled />
			<Waveform title={String(voice.seed ?? voice.ms)} />
			<span>{formatVoiceMs(voice.ms)}</span>
		</div>
	);
}

function Composer({ onSend, onSong }) {
	const { colors } = useTheme();
	const [draft, setDraft] = useState('');
	const recorder = useRecorder((voice) => onSend({ voice }));
	const send = (event) => {
		event.preventDefault();
		if (!draft.trim() || recorder.recording) return;
		onSend({ text: draft.trim() });
		setDraft('');
	};
	return (
		<form className="lb-chat-composer" onSubmit={send} style={{ background: colors.panel, color: colors.ink }}>
			{recorder.recording ? (
				<span className="lb-chat-recording" role="status">Recording… {formatVoiceMs(recorder.elapsed)} · tap to send</span>
			) : (
				<>
					{draft.trim() ? null : <RoundButton icon="music" label="Send a song" onClick={onSong} />}
					<textarea aria-label="Message" placeholder="Write to them…" rows={1} maxLength={500} value={draft} onChange={(event) => setDraft(event.target.value)}
						onKeyDown={(event) => {
							if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) send(event);
						}} />
				</>
			)}
			{draft.trim() ? <RoundButton icon="send" label="Send" submit filled /> : (
				<RoundButton icon={recorder.recording ? 'stop' : 'mic'} label={recorder.recording ? 'Stop and send' : 'Record a voice message'}
					onClick={recorder.recording ? recorder.stop : recorder.start} filled={recorder.recording} />
			)}
		</form>
	);
}

const messageText = (item) => item.text || item.clip?.title || 'A voice message';

function ChatBubble({ item, selecting, picked, reaction, onAction, onMenu, onReact }) {
	const { colors } = useTheme();
	const longPress = useRef(null);
	const pressed = useRef(false);
	useEffect(() => () => clearTimeout(longPress.current), []);
	const background = item.clip ? 'transparent' : item.mine ? mixHex(colors.panel, colors.gilt, 0.32) : colors.panel;
	return (
		<div className={`lb-chat-item${item.mine ? ' is-mine' : ''}${item.clip ? ' is-song' : ''}`}>
			<div className={`lb-chat-bubble${picked ? ' is-picked' : ''}`} style={{ background, color: item.clip ? colors.onDesk : colors.ink }}
				onContextMenu={(event) => {
					if (selecting) return;
					event.preventDefault();
					onMenu();
				}}
				onPointerDown={(event) => {
					if (selecting || event.button !== 0 || event.target.closest('.lb-chat-round')) return;
					pressed.current = false;
					longPress.current = setTimeout(() => { pressed.current = true; onMenu(); }, 430);
				}}
				onPointerMove={(event) => {
					if (Math.abs(event.movementY) > 4 || Math.abs(event.movementX) > 4) clearTimeout(longPress.current);
				}}
				onPointerLeave={() => clearTimeout(longPress.current)} onPointerCancel={() => clearTimeout(longPress.current)} onPointerUp={() => clearTimeout(longPress.current)}>
				{item.page ? (
					<button className="lb-chat-page" type="button" aria-pressed={selecting ? picked : undefined} onClick={() => { if (!pressed.current) onAction(); pressed.current = false; }}>
						<span className="lb-chat-page-photo">{item.page.photo ? <Photo photo={item.page.photo} /> : <Icon name="image" size={22} />}</span>
						<span><strong style={type.print}>{displayDate(item.page.localDate)}</strong><em>{item.text}</em></span>
					</button>
				) : item.clip ? <SongMessage message={item} /> : item.voice ? <VoiceMessage voice={item.voice} /> : <p className="lb-chat-words">{item.text}</p>}
				{item.page ? null : (
					<button type="button" className="lb-chat-bubble-action" aria-label={selecting ? `Select ${messageText(item)}` : `Options for ${messageText(item)}`}
						aria-pressed={selecting ? picked : undefined} onClick={() => { if (!pressed.current) onAction(); pressed.current = false; }} />
				)}
				{selecting ? <span className="lb-chat-tick" aria-hidden="true">{picked ? '✓' : ''}</span> : null}
				<p className="lb-chat-time">{item.time}{item.mine ? <Icon name="delivered" size={13} /> : null}</p>
			</div>
			{reaction ? <button type="button" className="lb-chat-reaction" aria-label="Remove reaction" onClick={onReact}>{reaction}</button> : null}
		</div>
	);
}

export function ChatScreen({ app, person }) {
	const { colors } = useTheme();
	const scroller = useRef(null);
	const [memories, setMemories] = useState(false);
	const [modal, setModal] = useState(null);
	const [picked, setPicked] = useState(null);
	const pages = app.received.filter((entry) => entry.from === person.name);
	const items = [
		...pages.map((page) => ({ id: page.id, page, text: page.text, time: displayDate(page.givenOn) })),
		{ id: 'sample-chat-message', text: 'Found another photograph from that summer. I kept a page for you.', time: '8:42 pm' },
		{ id: 'sample-chat-reply', text: 'I remember that hat. Thanks for keeping this.', mine: true, time: '8:47 pm' },
		{ id: 'sample-chat-song', clip: { title: 'Streetlights', start: 5, length: 10 }, mine: true, time: '8:49 pm' },
		...app.chatMessages.map((item) => ({
			...item,
			mine: true,
			time: item.createdAt ? new Date(item.createdAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : 'Saved',
		})),
	];
	const count = items.length;
	useEffect(() => {
		if (!memories && scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
	}, [count, memories]);
	const active = modal?.item;
	const close = () => setModal(null);
	const toggle = (item) => setPicked((current) => current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id]);
	const chosen = items.filter((item) => picked?.includes(item.id));
	const openPage = (item) => app.go({ name: 'memory', id: item.page.id });
	const back = () => {
		if (memories) setMemories(false);
		else app.back();
	};
	const save = () => {
		if (!chosen.length) return;
		close();
		setPicked(null);
		app.keepChatExcerpt({ id: chosen.map((item) => item.id).join('|'), text: chosen.map(messageText).join('\n\n'), person: person.name });
	};
	const title = memories ? `You & ${person.name}` : person.name;
	const sharedCount = pages.length === 1 ? 'one page' : `${pages.length} pages`;
	return (
		<>
			<div className={`lb-chat-screen${!memories && picked === null ? ' has-composer' : ''}`} inert={!!modal} aria-hidden={!!modal}>
				<Page bar="dock" gap={23} scrollRef={scroller} wash={memories ? colors.gilt : undefined}>
					<PageHeader title={title} subtitle={memories ? 'just your memories together' : `${sharedCount} between you`} emblem={false}
						portrait={<button type="button" aria-label={`${person.name}’s profile`} onClick={() => setModal({ kind: 'profile' })}><PersonSeal {...person} size={60} /></button>} />
					{memories ? (
						<div className="lb-chat-memories">
							{pages.map((page) => (
								<button key={page.id} type="button" onClick={() => openPage({ page })} style={{ background: colors.panel, color: colors.ink }}>
									{page.photo ? <Photo photo={page.photo} /> : <p className="lb-chat-words">{page.text}</p>}
									<span>{displayDate(page.localDate)} · from {person.name}</span>
								</button>
							))}
						</div>
					) : (
						<div className="lb-chat-thread" role="log" aria-label="Messages">
							{items.map((item) => (
								<ChatBubble key={item.id} item={item} selecting={picked !== null} picked={picked?.includes(item.id)}
									reaction={app.chatReactions[item.id]} onReact={() => app.reactToChat(item.id, null)}
									onAction={() => picked !== null ? toggle(item) : item.page ? openPage(item) : setModal({ kind: 'message', item })}
									onMenu={() => setModal({ kind: 'message', item })} />
							))}
						</div>
					)}
					<PageFooter label={`${memories ? 'memories' : 'chat'} · ${person.name}`} />
				</Page>
				<Dock actions={picked !== null ? [
					{ key: 'cancel', icon: 'close', label: 'Cancel', onPress: () => setPicked(null) },
					{ key: 'add', icon: 'bookmark', label: picked.length ? `Add ${picked.length}` : 'Add', disabled: !picked.length, primary: colors.gilt, onPress: () => setModal({ kind: 'excerpt' }) },
				] : [
					{ key: 'back', icon: 'back', label: 'Back', onPress: back },
					{ key: 'memories', icon: 'images', label: 'Memories', ariaLabel: memories ? 'Back to the chat' : 'Memories', active: memories, onPress: () => setMemories((value) => !value) },
				]}>
					{!memories && picked === null ? <Composer onSend={app.addChatMessage} onSong={() => setModal({ kind: 'song' })} /> : null}
				</Dock>
			</div>
			{modal?.kind === 'song' ? <SongSheet name={person.name} onClose={close} onAdd={(message) => { app.addChatMessage(message); close(); }} /> : null}
			{modal?.kind === 'message' ? (
				<Overlay label="Message options" onClose={close}>
					<Panel>
						<div className="lb-chat-reactions" role="group" aria-label="React to the message">
							{REACTIONS.map(([emoji, label]) => (
								<button key={label} type="button" aria-label={label} aria-pressed={app.chatReactions[active.id] === emoji} onClick={() => {
									app.reactToChat(active.id, app.chatReactions[active.id] === emoji ? null : emoji);
									close();
								}}>{emoji}</button>
							))}
						</div>
						<button className="lb-chat-menu-action" type="button" onClick={() => { setPicked([active.id]); close(); }}>
							<Icon name="bookmark" size={19} /> Add to today’s memory
						</button>
					</Panel>
				</Overlay>
			) : null}
			{modal?.kind === 'excerpt' ? (
				<Overlay label="Keep these messages" onClose={close}>
					<Panel>
						<div className="lb-chat-thread">
							{chosen.map((item) => (
								<p key={item.id} className={`lb-chat-kept${item.mine ? ' is-mine' : ''}`} style={{ background: item.mine ? mixHex(colors.panel, colors.gilt, 0.26) : colors.paperWhite, color: colors.ink }}>
									{messageText(item)}
								</p>
							))}
						</div>
						<p className="lb-chat-snippet-foot" style={{ ...type.small, color: colors.inkMuted }}>kept in LookBack</p>
					</Panel>
					<div className="lb-song-actions"><PillButton label="Close" onClick={close} /><PillButton label="Add to today’s memory" icon="bookmark" onClick={save} /></div>
				</Overlay>
			) : null}
			{modal?.kind === 'profile' ? (
				<Overlay label={`${person.name}’s profile`} onClose={close}>
					<DeskCard><div className="lb-native-profile"><PersonSeal {...person} size={110} /><h3 style={type.heading}>{person.name}</h3><p>friends · you added each other</p></div></DeskCard>
				</Overlay>
			) : null}
		</>
	);
}
