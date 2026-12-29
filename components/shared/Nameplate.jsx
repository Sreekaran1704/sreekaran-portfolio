// The nameplate is drawn for this paper alone: English letters, each taken from
// the Telugu one closest to its sound (the pairs are listed in design/nameplate.html).
// Each file is that drawing in outline, so there is no font to load. The `-small`
// files are the same letters without the shadow, and with the engraved line cut
// bolder so it still shows on phones, in the footer and in the sticky bar.
const plates = {
	portfolio: {
		alt: 'Sreekaran Reddy Portfolio',
		wide: { src: '/nameplate/portfolio.svg', width: 2771, height: 301 },
		phone: { src: '/nameplate/portfolio-small.svg', width: 2763, height: 293 },
		small: { src: '/nameplate/portfolio-small.svg', width: 2763, height: 293 },
	},
	resume: {
		alt: 'Sreekaran Résumé',
		wide: { src: '/nameplate/resume.svg', width: 1904, height: 226 },
		phone: { src: '/nameplate/resume-small.svg', width: 1896, height: 218 },
	},
	name: {
		alt: 'Sreekaran Reddy',
		small: { src: '/nameplate/name-small.svg', width: 1767, height: 293 },
	},
};

function Nameplate({ plate = 'portfolio', size = 'wide', alt, ...rest }) {
	const { [size]: main, phone, alt: name } = plates[plate];
	return (
		<picture>
			{size === 'wide' && (
				<source media="(max-width: 719px)" srcSet={phone.src} width={phone.width} height={phone.height} />
			)}
			<img {...main} {...rest} alt={alt ?? name} className={`np-plate np-plate-${plate}`} />
		</picture>
	);
}

export default Nameplate;
