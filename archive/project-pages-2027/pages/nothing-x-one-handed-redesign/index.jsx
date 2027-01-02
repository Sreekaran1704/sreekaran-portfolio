import PagesMetaHead from '../../../components/PagesMetaHead';
import NothingTry from '../../../components/projects/NothingTry';
import { Ending, Room, Story } from '../../../components/projects/RoomStory';
import { shelf } from '../../../data/projectCards';
import { nothing } from '../../../data/roomStories';

// After the four rooms come the ten on the shelves.
const [url, , title] = shelf[0];
const more = '/projects/nothing-x-one-handed-redesign/all-screens';

// The short story. Every screen, and how it was made, is in all-screens.jsx.
export default function NothingX() {
	return (
		<Story gray>
			<PagesMetaHead
				title="Nothing X, Redesigned for One Thumb"
				description="The buttons I tap most in the Nothing X app sat in the top corners, where my thumb has to stretch. So I reworked 12 screens to bring them down. Try both versions here."
				keywords="UX design, one-handed use, interaction design, mobile navigation, Nothing X, redesign concept"
				image="/og/nothing-x.png"
				imageAlt="Nothing X, redesigned for one hand. The home screen before and after, with the buttons moved to the bottom."
			/>

			<Room shots={nothing} />

			<NothingTry />

			<Ending
				ask="Does it work for anyone else?"
				answer="I don’t know yet."
				line="It’s my own concept, not their app, and nobody else has tested it. Next, I’d watch people use both, and count how often they shift their grip."
				links={[['See all 12 screens', more], ['Read how I made it', `${more}#how-i-made-it`]]}
				next={{ url, title }}
			/>
		</Story>
	);
}
