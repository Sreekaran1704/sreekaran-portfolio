import Image from 'next/image';
import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import SectionHead from '../shared/SectionHead';
import Reveal from '../shared/Reveal';
import { resumePdfDownloadUrl } from '../../data/resumeData';
import styles from './Byline.module.css';

const LINKS = [
	['Email', FiMail, 'mailto:sreekaran.2021@gmail.com'],
	['LinkedIn', FiLinkedin, 'https://www.linkedin.com/in/sree1704'],
	['GitHub', FiGithub, 'https://github.com/Sreekaran1704'],
];

// Section A: the hook shows the work, this says who made it, and the
// projects section carries on. Set like every other section of the paper.
export default function Byline() {
	return (
		<div className="np-wrap np-section">
			<SectionHead
				as="h1"
				section="Section A · The byline"
				page="Page A1"
				title="Sreekaran Reddy"
				dek="That was a little of my work. Here’s who made it, and then the rest."
			/>

			<Reveal className={styles.grid}>
				<figure className={styles.photo}>
					<Image
						src="/images/sreekaran_profile.jpg"
						alt="Sreekaran Reddy"
						width={2251}
						height={2503}
						sizes="(max-width: 719px) 38vw, 300px"
					/>
					<figcaption>When a number looks too good, I get curious.</figcaption>
				</figure>

				<div className={styles.story}>
					<p className="np-kicker">Data analyst &amp; data scientist</p>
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
						<a href="/resume" target="_blank" rel="noopener" className="np-cta np-cta-primary pen pen-lead" aria-label="View Resume (opens in a new tab)">
							View Resume <FiArrowUpRight aria-hidden="true" />
						</a>
						<a href={resumePdfDownloadUrl} className="np-cta np-cta-pdf pen" aria-label="Download resume as PDF">
							PDF <FiDownload aria-hidden="true" />
						</a>
					</span>
					<p className={styles.links}>
						{LINKS.map(([name, Icon, href]) => (
							<a key={name} href={href} className="np-btn is-reach" {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer', 'aria-label': `${name} (opens in a new tab)` })}><Icon aria-hidden="true" />{name}</a>
						))}
					</p>
				</aside>
			</Reveal>
		</div>
	);
}
