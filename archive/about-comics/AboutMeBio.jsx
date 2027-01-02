import SectionHead from '../shared/SectionHead';
import Journey from './Journey';
import MidnightText from './MidnightText';

// About: the contest I first wrote code for, playable, then the years since as
// a comic strip whose last panel is still empty. Words in data/journeyData.js.
function AboutMe() {
	return (
		<div className="np-wrap np-section">
			<SectionHead section="Section D · Profile" page="Page D1" title="About me" dek="Curious who’s behind the work? Here’s how I got here." />
			<MidnightText />
			<Journey />
		</div>
	);
}

export default AboutMe;
