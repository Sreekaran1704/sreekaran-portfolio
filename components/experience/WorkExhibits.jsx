import s from './WorkExhibits.module.css';

// One drawing for each of the three stories that turn on an idea: gray for the
// comparison, blue for the point, every part labelled where it sits.

const Ads = () => (
	<>
		<h5>Inquiries, by what the ad said</h5>
		<div className={s.bars}>
			<p>Past results only</p>
			<div><i style={{ width: `${80 / 1.1}%` }} /><span>100</span></div>
			<p><b>Past results, the admission test and its last date</b></p>
			<div><i className={s.point} style={{ width: '80%' }} /><span><b>about 110</b></span></div>
		</div>
		<figcaption>For every 100 inquiries from the first ad, the second brought about 110. 15 postal codes saw each one. Small test: a good sign, not proof.</figcaption>
	</>
);

const Marks = () => (
	<>
		<h5>When does a student get a second look?</h5>
		<div className={s.ranges}>
			<span className={s.line}><b>Scholarship line</b></span>
			<p>Clear of the line</p>
			<div><i style={{ left: '62%', width: '26%' }} /></div>
			<p><b>Crosses it: a second look</b></p>
			<div><i className={s.point} style={{ left: '34%', width: '27%' }} /></div>
		</div>
		<figcaption>Drawn to explain the rule. These aren’t real students.</figcaption>
	</>
);

const Bids = () => (
	<>
		<h5>What the tool hands back for one bid</h5>
		<div className={s.bid}>
			<div className={s.price}><span>Low</span><i className={s.point} /><span>High</span></div>
			<p><b>A price range, 10 to 20% wide</b></p>
			<ol>
				{[['Materials', 100], ['Labor', 72], ['Location', 48], ['Time', 26]].map(([name, w]) => <li key={name}><span>{name}</span><i style={{ width: `${w * 0.7}%` }} /></li>)}
			</ol>
			<p>What’s pushing the price, biggest first</p>
		</div>
		<figcaption>An example. Real bids and their numbers stay private.</figcaption>
	</>
);

const ALL = { ads: Ads, marks: Marks, bids: Bids };
export default function WorkExhibit({ name }) {
	const Drawing = ALL[name];
	return <figure className={s.exhibit}><Drawing /></figure>;
}
