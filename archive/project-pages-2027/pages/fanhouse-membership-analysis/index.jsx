import PagesMetaHead from '../../../components/PagesMetaHead';
import { Big, Ending, Numbers, Room, Sheet, Story } from '../../../components/projects/RoomStory';
import { fanhouseLinks } from '../../../data/fanhouseStudy';
import { rooms } from '../../../data/projectCards';
import { fanhouse } from '../../../data/roomStories';

const next = rooms[rooms.findIndex((room) => room.photo === 'receipts') + 1];

// The short story. The method, the checks and the notebook are in full-study.jsx.
export default function Fanhouse() {
	return (
		<Story>
			<PagesMetaHead
				title="Members Spent More. Was It the Membership? | FanHouse"
				description="Members spent 22.3% more, and it looked like a win. But they already spent 40.6% more before the membership existed. A matched difference-in-differences study on synthetic data."
				keywords="synthetic data, causal inference, matching, difference-in-differences"
				image="/og/fanhouse.png"
				imageAlt="Members spent more. Was it the membership? FanHouse, a study on synthetic data. What they bought went up; what they paid, I can’t tell."
			/>

			<Room shots={fanhouse} />

			<Sheet>
				<div>
					<h2>Was I right? I could check.</h2>
					<p>I built this store, so I ran it again without the perks and saw the real answer.</p>
				</div>
				<Numbers>
					<Big before="I said they paid" after="less a day">1.0¢</Big>
					<Big before="The truth was" after="less a day" truth>1.1¢</Big>
				</Numbers>
			</Sheet>

			<Ending
				ask="So should the store push it?"
				answer="Not yet. I’d test it first."
				line="Give the membership to people at random. Then count the profit, not the spending."
				links={[['Play with the numbers', fanhouseLinks.dashboard], ['Read the full study', '/projects/fanhouse-membership-analysis/full-study'], ['See the code', fanhouseLinks.github]]}
				next={next}
			/>
		</Story>
	);
}
