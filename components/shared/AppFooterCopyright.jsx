import Nameplate from './Nameplate';

const COPYRIGHT_YEAR = 2026;

function AppFooterCopyright() {
	return (
		<div className="np-footer-inner">
			<p className="np-footer-plate"><Nameplate size="small" loading="lazy" /></p>
			<p className="np-footer-text">
				&copy; {COPYRIGHT_YEAR} Sreekaran Reddy. You read to the last page.
				Thank you.
			</p>
		</div>
	);
}

export default AppFooterCopyright;
