import Image from 'next/image';
import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import Reveal from '../shared/Reveal';
import { resumePdf, resumePdfDownload } from '../../data/resume';
import styles from './Byline.module.css';

const LINKS = [
	['Email', FiMail, 'mailto:sreekaran.2021@gmail.com'],
	['LinkedIn', FiLinkedin, 'https://www.linkedin.com/in/sree1704'],
	['GitHub', FiGithub, 'https://github.com/Sreekaran1704'],
];

function SocialLinks() {
	return (
		<p className={styles.links}>
			{LINKS.map(([name, Icon, href]) => {
				const external = href.startsWith('http');
				return (
					<a key={name} href={href}
						aria-label={external ? `${name} (opens in a new tab)` : name}
						{...(external && { target: '_blank', rel: 'noreferrer' })}>
						<Icon aria-hidden="true" />{name}
					</a>
				);
			})}
		</p>
	);
}

export default function Byline() {
	return (
		<div className={`np-wrap np-section ${styles.byline}`}>
			<header className={styles.index}>
				<span>Section A · The byline</span>
				<p>That was a little of my work. Here’s who made it, and then the rest.</p>
				<span>Page A1</span>
			</header>

			<Reveal className={styles.grid}>
				<figure className={styles.photo}>
					<Image
						src="/images/sreekaran_profile.jpg"
						alt="Sreekaran Reddy"
						width={2251}
						height={2503}
						sizes="(max-width: 719px) 28vw, (max-width: 1300px) 36vw, 450px"
					/>
					<figcaption>When a number looks too good, I get curious.</figcaption>
				</figure>

				<div className={styles.story}>
					<div className={styles.lead}>
						<h1>Sreekaran Reddy</h1>
						<p>Data analyst &amp; data scientist</p>
						<SocialLinks />
					</div>
					<h2 className={styles.promise}>The good part is usually in the <em>second look.</em></h2>
					<p>
						The first look gave me a near-perfect forecast. The second found the mistake behind it.
						Most of the projects below started the same way.
					</p>
					<p>
						I like making things as much as checking them, so you&rsquo;ll find apps and
						redesigns in there next to the data.
					</p>
				</div>

				<aside className={styles.facts} aria-label="At a glance">
					<dl>
						<div>
							<dt>Looking for</dt>
							<dd>Data, applied AI and design roles, anywhere in the US</dd>
						</div>
						<div>
							<dt>Degree</dt>
							<dd>M.S. Computer Science, 3.97&nbsp;GPA</dd>
						</div>
					</dl>
					<span className="np-cta-split">
						<a href={resumePdf} target="_blank" rel="noreferrer" className="np-cta np-cta-primary pen pen-lead" aria-label="View Resume, a PDF (opens in a new tab)">
							View Resume <FiArrowUpRight aria-hidden="true" />
						</a>
						<a href={resumePdfDownload} className={styles.download} aria-label="Download resume as PDF">
							PDF <FiDownload aria-hidden="true" />
						</a>
					</span>
				</aside>
			</Reveal>
		</div>
	);
}
