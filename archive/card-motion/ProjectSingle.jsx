import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import readingTimes from '../../data/readingTimes.json';
import Reveal from '../shared/Reveal';
import { PICTURES } from './CardPictures';
import useCardMove from './useCardMove';
import s from './ProjectCards.module.css';

const real = (href) => href && href !== '#';

// A line in the index: the whole row is the link.
export function BriefRow({ card, url }) {
	return (
		<li className={s.brief}>
			<Link href={`/projects/${url}`}>
				<span>
					<strong>{card.title}</strong>
					<span>{card.line}</span>
				</span>
				<FiArrowRight aria-hidden="true" />
			</Link>
		</li>
	);
}

// A story with a picture. Its parts sit on shared rows, so pictures, titles and
// buttons line up across the page whatever the length of the words.
function ProjectSingle({ card, index = 0, url, category, githubUrl, liveUrl }) {
	const lead = card.size === 'lead';
	const href = `/projects/${url}`;
	const Picture = PICTURES[url];
	const moment = useCardMove(url, index);

	return (
		<Reveal as="article" delay={index * 0.07} className={`${s.card} ${lead ? s.lead : s.story}`}>
			<Link {...moment} href={href} className={s.picture} tabIndex={-1} aria-hidden="true">
				<Picture />
			</Link>

			<p className={s.label}>
				<span>{category}</span>
				{readingTimes[url] && <span>{readingTimes[url]} min read</span>}
			</p>
			<h3 className={s.title}><Link href={href}>{card.title}</Link></h3>
			<p className={s.line}>{card.line}</p>
			{/* Our own words from data/projectCards.js; <em> is the part to remember. */}
			<p className={s.result} dangerouslySetInnerHTML={{ __html: card.result }} />

			<p className={s.links}>
				<Link href={href} className={`np-btn ${lead ? '' : 'is-get'}`} aria-label={`${card.action}: ${card.title}`}>
					{card.action} <FiArrowRight aria-hidden="true" />
				</Link>
				{lead && real(liveUrl) && (
					<a href={liveUrl} className="np-btn is-get" target="_blank" rel="noopener noreferrer" aria-label={`${card.live} (opens in a new tab)`}>
						{card.live} <FiArrowUpRight aria-hidden="true" />
					</a>
				)}
				{lead && real(githubUrl) && (
					<a href={githubUrl} className="np-btn is-reach" target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${card.title} (opens in a new tab)`}>
						GitHub <FiArrowUpRight aria-hidden="true" />
					</a>
				)}
			</p>
		</Reveal>
	);
}

export default ProjectSingle;
