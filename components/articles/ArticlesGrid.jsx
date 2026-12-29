import { useRef, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import SectionHead from '../shared/SectionHead';
import { articlesData } from '../../data/articlesData';
import { PICTURES } from './ArticlePictures';
import s from './Articles.module.css';

// My most popular article leads; the rest run newest to oldest.
const ORDER = [6, 7, 5, 4, 3, 2, 1];
const articles = ORDER.map((id) => articlesData.find((article) => article.id === id));
// How many a phone shows before it asks.
const PHONE_PREVIEW = 3;

function Article({ article, lead }) {
	const Picture = PICTURES[article.id];
	const link = { href: article.url, target: '_blank', rel: 'noopener noreferrer' };
	return (
		<li className={lead ? s.lead : s.story}>
			<a {...link} className={s.picture} tabIndex={-1} aria-hidden="true"><Picture /></a>
			<div className={s.words}>
				<p className={s.label}><span>{lead ? 'My most popular article' : article.topic}</span><span>{article.readTime}</span></p>
				<h3><a {...link}>{article.title}</a></h3>
				<p className={s.text}>{article.line}</p>
				<p className={s.go}>
					<a {...link} className={`np-btn ${lead ? '' : 'is-get'}`} aria-label={`Read on LinkedIn: ${article.title} (opens in a new tab)`}>
						{lead ? 'Read it on LinkedIn' : 'Read it'} <FiArrowUpRight aria-hidden="true" />
					</a>
				</p>
			</div>
		</li>
	);
}

function ArticlesGrid() {
	const [expanded, setExpanded] = useState(false);
	const list = useRef(null);
	// On a phone, hand focus to the first article the button reveals.
	const showAll = () => {
		setExpanded(true);
		requestAnimationFrame(() => list.current?.children[PHONE_PREVIEW]?.querySelector('h3 a')?.focus({ preventScroll: true }));
	};

	return (
		<div className="np-wrap np-section">
			<SectionHead
				section="Section E · Opinion & Essays"
				page="Page E1"
				title="A few things I wrote"
				dek="Looking for someone who can explain the hard parts? This is where I practice, sometimes as a bedtime story."
			/>
			<ul ref={list} className={`${s.list} ${expanded ? '' : s.collapsed}`}>
				{articles.map((article, i) => <Article key={article.id} article={article} lead={i === 0} />)}
			</ul>
			{!expanded && (
				<button type="button" className={`np-show-all ${s.more}`} onClick={showAll}>
					Show {articles.length - PHONE_PREVIEW} more <span aria-hidden="true">↓</span>
				</button>
			)}
		</div>
	);
}

export default ArticlesGrid;
