import { useState } from 'react';
import s from './Experience.module.css';

const PHONE = '(max-width: 760px) and (max-aspect-ratio: 4/5)'; // the same as in Experience.module.css
const sizes = 'max(132vw, 1312px)';
const sources = (name) => ({ tall: `/${name}-tall.webp`, small: `/${name}-wide-s.webp`, set: `/${name}-wide-s.webp 1600w, /${name}-wide.webp 2419w` });

// A photo from public/ (`name` is its folder and name), with one cut for laptops and one for phones. Experience and About share it. `over` fades in on top of the last one; `early` loads with the page, so a jump here never finds an empty screen.
export default function Photo({ name, alt, over, early }) {
	const [ready, setReady] = useState(false);
	const { tall, small, set } = sources(name);
	return (
		<picture>
			<source media={PHONE} srcSet={tall} width={1170} height={2532} />
			<img ref={(img) => { if (img?.complete && img.naturalWidth) setReady(true); }} className={`${s.photo} ${over ? s.over : ''}`} data-ready={ready || undefined} src={small} srcSet={set} sizes={sizes} width={3024} height={1440} loading={over || early ? undefined : 'lazy'} fetchPriority={early ? 'low' : undefined} decoding="async" alt={alt} onLoad={() => setReady(true)} />
		</picture>
	);
}

export function preload(name) {
	const img = new Image();
	const { tall, small, set } = sources(name);
	if (window.matchMedia(PHONE).matches) { img.src = tall; return; }
	img.sizes = sizes;
	img.srcset = set;
	img.src = small;
}
