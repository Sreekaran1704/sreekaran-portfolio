import { FiArrowLeft, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import PagesMetaHead from '../../components/PagesMetaHead';
import { ReadingSection, StoryContents } from '../../components/reading/ReadingKit';
import { projectsData } from '../../data/projectsData';
import { caseStudies } from '../../data/caseStudies';
import { projectNotes } from '../../data/projectNotes';
import Link from 'next/link';
import ProjectVideo from '../../components/projects/ProjectVideo';
import dynamic from 'next/dynamic';
import { CaseBrief, WorkingBoard } from '../../components/projects/CaseBrief';
import ReadingTime from '../../components/reading/ReadingTime';
import BeforeAfterGroup from '../../components/projects/BeforeAfter';

const OWN_PAGE = ['connect-head-sony-ult-wear', 'market-pulse-job-market-intelligence', 'genre-controlled-story-generation-qlora', 'medpredicts-hospital-readmission-forecasting', 'nothing-x-one-handed-redesign', 'southwest-assigned-seating', 'photocull', 'fanhouse-membership-analysis', 'loan-default-forecasting'];

// Each of these belongs to one project, so only that project's page loads it.
const LookBackStudy = dynamic(() => import('../../components/projects/LookBackStudy'));
const DiaryOpening = dynamic(() => import('../../components/projects/lookback/DiaryOpening'));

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

function ProjectSingle({ project, study }) {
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
		return <LookBackStudy project={project} study={study} links={projectLinks} />;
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
						{project.ProjectHeader.publishDate} · {decode(project.ProjectHeader.tags)}<ReadingTime url={project.url} />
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

				<CaseBrief study={study} />

				{media && (
					<section className="pj-media" aria-label="Video and screenshots">
						{media.video && <ProjectVideo video={media.video} />}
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

				<WorkingBoard study={study} />

				<section className="rd-glance" aria-label="Project facts">
					<div className="rd-glance-grid">
						<div>
							<h2 className="rd-glance-heading">{tech.title}</h2>
							<ul className="rd-tools">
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

// Projects with a file of their own under pages/projects are not built here.
export function getStaticPaths() {
	return {
		paths: projectsData.filter((project) => project.ProjectInfo.ProjectDetails && !OWN_PAGE.includes(project.url)).map((project) => ({ params: { id: project.url } })),
		// Older links used the project's number; those are built the first time they are asked for.
		fallback: 'blocking',
	};
}

export function getStaticProps({ params }) {
	const project = projectsData.find((item) => item.url === params.id || String(item.id) === params.id);
	if (!project) return { notFound: true };
	if (project.url !== params.id) return { redirect: { destination: `/projects/${project.url}`, permanent: true } };
	return { props: { project, study: caseStudies[project.url] ?? null } };
}

export default ProjectSingle;
