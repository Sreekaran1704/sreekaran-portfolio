import { resumePdf } from '../../data/resume';
import SocialIcons from './SocialIcons';
import b from './Buttons.module.css';
import styles from './AppFooter.module.css';

// The long pencil at the top of every page, used down to a stub at the end of the line it drew.
// The stub comes from design/footer-draft/stub.py, the same pencil as the navbar's.
export default function AppFooter() {
	return (
		<footer className={`np-footer ${styles.footer}`}>
			<div className={styles.line} aria-hidden="true">
				<svg viewBox="0 0 1000 14" preserveAspectRatio="none"><path d="M0 6C90 2 160 10 260 7S430 3 540 7 720 10 820 6 950 8 1000 7" /></svg>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src="/footer/pencil.webp" width={2000} height={348} loading="lazy" alt="" />
			</div>
			<div className={styles.row}>
				<p className={styles.words}>That&rsquo;s the whole pencil.</p>
				<div className={`${b.buttons} ${styles.links}`}>
					<a className={`${b.button} ${b.main}`} href={resumePdf} target="_blank" rel="noopener noreferrer" aria-label="Resume, a PDF (opens in a new tab)">Resume</a>
					<SocialIcons />
				</div>
			</div>
		</footer>
	);
}
