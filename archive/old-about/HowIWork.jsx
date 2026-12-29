import Link from 'next/link';

// How I think, work with people, design, and spend time off. Every line comes from the
// experience record, a project's own story, or how the owner describes the work.
const columns = [
	{
		label: 'Thinking',
		title: 'How I think',
		tone: 'front',
		points: [
			['I write the plan before I see the data.', 'For the Southwest study, the question, routes and measures were on GitHub before the first download.'],
			['A result that looks too good gets investigated.', 'That habit caught a leak that made two forecasting models look brilliant.'],
			['I publish what didn’t hold up.', 'The Southwest study says it plainly: one airline changed, so chance can’t be fully ruled out.'],
		],
	},
	{
		label: 'Teamwork',
		title: 'How I work with people',
		tone: 'projects',
		points: [
			['I explain until the decision-maker can defend it.', 'I walked a school principal through a scholarship model one user story at a time, until they backed the change.'],
			['I listen before I build again.', 'I talked with all 23 of Lettersplus’s alpha testers, and each round shaped the next build.'],
			['I like helping others get good.', 'I taught Python to about 247 school students, coached 20+ university projects, and helped hire 8 engineers.'],
		],
	},
	{
		label: 'Design',
		title: 'How I design',
		tone: 'contact',
		points: [
			['I borrow from real objects.', 'This site comes from printed newspapers. Lettersplus keeps your years as books on a window shelf, with the real sky outside.', '/projects/lookback-daily-memory-journal', 'See Lettersplus'],
			['Your thumb should reach everything.', 'I design for one hand first. It’s how I reworked 12 screens of the app I use for my earbuds.', '/projects/nothing-x-one-handed-redesign', 'See the redesign'],
			['I can’t leave a half-baked detail alone.', 'When my app’s bookshelf still felt flat, I went back to pen and paper and redrew it until it became a window.'],
		],
	},
	{
		label: 'After hours',
		title: 'Off the clock',
		tone: 'experience',
		points: [
			['I turn bad days into side projects.', 'After a final-round rejection I put on some rock, got annoyed at my headphones’ app, and rebuilt it.'],
			['I fidget, so I measured it.', 'I turned the dial on my earbuds case into a Mac controller that logs every turn.'],
			['I tell stories about technical things.', 'I’ve written about language models as a bedtime story, and cast a forecasting backtest as an office drama.'],
		],
	},
];

export default function HowIWork() {
	return (
		<div className="hw">
			{columns.map((column) => (
				<section key={column.title} className={`np-ab-chapter np-tone-${column.tone}`}>
					<header className="np-ab-chapter-head">
						<span className="hw-label">{column.label}</span>
						<h4>{column.title}</h4>
					</header>
					<ul>
						{column.points.map(([lead, rest, href, link]) => (
							<li key={lead}>
								<strong>{lead}</strong> {rest}
								{href && <> <Link href={href}>{link}</Link></>}
							</li>
						))}
					</ul>
				</section>
			))}
		</div>
	);
}
