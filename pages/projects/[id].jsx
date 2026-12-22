import { FiArrowLeft, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import PagesMetaHead from '../../components/PagesMetaHead';
import { ReadingSection, StoryContents } from '../../components/reading/ReadingKit';
import { projectsData } from '../../data/projectsData';
import { projectNotes } from '../../data/projectNotes';
import Link from 'next/link';
import ProjectVideo from '../../components/projects/ProjectVideo';
import ConnectHeadDemo from '../../components/projects/ConnectHeadDemo';
import LookBackStudy from '../../components/projects/LookBackStudy';
import DiaryOpening from '../../components/projects/lookback/DiaryOpening';
import BeforeAfterGroup from '../../components/projects/BeforeAfter';

// Some data strings carry a literal "&amp;".
const decode = (text = '') => text.replace(/&amp;/g, '&');

// Details are written as "Label: text" blocks separated by blank lines. Each
// block becomes its own paragraph with the label set in bold.
function DetailText({ text }) {
	return decode(text)
		.split(/\n\s*\n/)
		.filter(Boolean)
		.map((block, i) => {
			const match = block.match(/^([^:.\n]{2,48}):\s+([\s\S]+)$/);
			return match ? (
				<p key={i}>
					<strong>{match[1]}:</strong> {match[2]}
				</p>
			) : (
				<p key={i}>{block}</p>
			);
		});
}

function ProjectSingle({ project }) {
	const info = project.ProjectInfo;
	const tech = info.Technologies[0];
	const note = projectNotes[project.url];
	const media = project.ProjectMedia;
	// The sample-diary opening is off for now (the user's call, 11 Dec 2026); set ProjectMedia.diaryOpening to bring it back.
	const hasDiaryOpening = media?.diaryOpening === true;
	// An app with files to download offers one button per platform in place of the live link.
	const links = [
		...(project.downloads
			? project.downloads.map((d) => ({ ...d, download: true }))
			: [project.liveUrl && project.liveUrl !== '#' && { href: project.liveUrl, label: note?.liveLabel || 'Live site' }]),
		project.githubUrl && project.githubUrl !== '#' && { href: project.githubUrl, label: 'GitHub' },
	].filter(Boolean);
	const projectLinks = (
		<>
			{links.length > 0 && (
				<div className="fh-study-links">
					{links.map((link, i) => (
						<a
							key={link.href}
							href={link.href}
							target="_blank"
							rel="noopener noreferrer"
							className={`notice-link-btn ${i > 0 && !link.download ? 'notice-link-outline' : ''}`}
							aria-label={link.download ? `${link.label}: ${project.title}` : `${link.label} for ${project.title}`}
						>
							{link.label} {link.download ? <FiDownload aria-hidden="true" /> : <FiArrowUpRight aria-hidden="true" />}
						</a>
					))}
				</div>
			)}
			{project.downloadsNote && <p className="pj-downloads-note">{project.downloadsNote}</p>}
		</>
	);

	if (media?.demo === 'lookback') {
		return <LookBackStudy project={project} links={projectLinks} />;
	}

	return (
		<div className="reader project-detail-page px-6 py-8 sm:px-10 lg:px-16">
			<PagesMetaHead
				title={project.title}
				description={decode(note?.summary || info.ObjectivesDetails)}
				{...(project.ogImage && { image: project.ogImage, imageAlt: project.ogImageAlt || project.title })}
			/>

			<div className="mx-auto max-w-4xl">
				<Link href="/#projects" className="project-detail-back-btn mt-8">
					<FiArrowLeft aria-hidden="true" /> Back to Projects
				</Link>

				<header className="fh-hero">
					<span className="fh-eyebrow">{project.category}</span>
					<h1 className="fh-hero-title">{decode(project.ProjectHeader.title)}</h1>
					<p className="fh-hero-byline">
						{project.ProjectHeader.publishDate} · {decode(project.ProjectHeader.tags)}
					</p>

					{!hasDiaryOpening && projectLinks}
					{media?.demo && !hasDiaryOpening && (
						<a href="#live-prototype" className="pj-try-line">
							<span className="chd-stage-pulse" aria-hidden="true" /> You can try the app’s interface below, no download needed <span aria-hidden="true">↓</span>
						</a>
					)}
				</header>

				{hasDiaryOpening && (
					<>
						<DiaryOpening />
						{projectLinks}
					</>
				)}

				{/* Everything a skimming reader needs, before any section is opened. */}
				<section className="rd-glance" aria-label="At a glance">
					{note?.finding && (
						<div className="rd-tldr">
							<h2>Key finding</h2>
							<p>{note.finding}</p>
						</div>
					)}

					<div className="rd-glance-grid">
						<div>
							<h2 className="rd-glance-heading">{info.ObjectivesHeading}</h2>
							<p className="rd-objective">{decode(info.ObjectivesDetails)}</p>
							{/* The tools sit under the objective, beside the facts, so the two columns end close together. */}
							<ul className="rd-tools" aria-label={tech.title}>
								{tech.techs.map((name) => (
									<li key={name}>{name}</li>
								))}
							</ul>
						</div>

						<dl className="rd-facts">
							{info.CompanyInfo.map((item) => (
								<div key={item.id ?? item.title}>
									<dt>{item.title}</dt>
									<dd>{decode(item.details)}</dd>
								</div>
							))}
						</dl>
					</div>

				</section>

				{media && (
					<section className="pj-media" aria-label="Video and screenshots">
						{media.video && <ProjectVideo video={media.video} />}
						{media.demo === 'connect-head' && <ConnectHeadDemo />}
						{media.compare?.length > 0 && <BeforeAfterGroup items={media.compare} />}

						{media.images?.length > 0 && (
							<div className={`pj-media-shots${media.shotsLayout === 'phones' ? ' pj-media-shots--phones' : ''}`}>
								{media.images.map((image) => (
									<figure key={image.img} className="fh-image-figure">
										<img src={image.img} alt={image.title} loading="lazy" />
										<figcaption>{image.title}</figcaption>
									</figure>
								))}
							</div>
						)}

						{media.note && <p className="pj-media-note">{media.note}</p>}
					</section>
				)}

				<StoryContents label={info.ProjectDetailsHeading || 'In this story'} />

				{info.ProjectDetails.map((detail, index) => (
					<ReadingSection
						key={detail.title || index}
						eyebrow={`Part ${index + 1}`}
						title={decode(detail.title || `Part ${index + 1}`)}
					>
						<DetailText text={detail.details} />
						{detail.compare?.length > 0 && <BeforeAfterGroup items={detail.compare} />}
					</ReadingSection>
				))}
			</div>
		</div>
	);
}

export async function getServerSideProps({ query }) {
	const { id } = query;
	const project = projectsData.find(
		(project) => project.url === id || project.id === parseInt(id)
	);

	if (!project) {
		return {
			notFound: true,
		};
	}

	return {
		props: {
			project,
		},
	};
}

export default ProjectSingle;
