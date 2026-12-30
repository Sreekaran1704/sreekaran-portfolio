import Reveal from './Reveal';

// The banner every section of the paper opens with: a heavy rule, the section
// slug and page number, the section title, and a one-line standfirst. The vine
// beside a title carries on from its first and last letters, so it is told which
// they are (see .grown in styles/edition.css).
const vine = (title) => `grown from-${title[0]} to-${title.at(-1)}${title.length > 21 ? ' is-long' : ''}`;

function SectionHead({ section, page, title, dek, as: Tag = 'h2' }) {
	return (
		<Reveal as="header" className="np-section-head">
			<div className="np-section-slug">
				<span>{section}</span>
				<span>{page}</span>
			</div>
			<Tag className="np-section-title"><span className={vine(title)}>{title}</span></Tag>
			{dek && <p className="np-section-dek">{dek}</p>}
		</Reveal>
	);
}

export default SectionHead;
