import PagesMetaHead from '../../../components/PagesMetaHead';
import { ShortStory } from '../../../components/projects/LightStory';
import { lettersplus } from '../../../data/lightStories';

// The short version. The long one is in long-version.jsx. The address keeps the app's old name, LookBack, so existing links work.
export default function Lettersplus() {
	return (
		<>
			<PagesMetaHead
				title="Lettersplus: A Letter to Yourself, Opened a Year Later"
				description="Lettersplus is my Android diary app. Seal one short letter today, and it comes back on the same day next year."
				keywords="Lettersplus, diary app, Android, product design, React Native, on-device AI"
				image="/og/lettersplus.png"
				imageAlt="A letter to yourself, opened a year later. A sealed envelope in front of Lettersplus, my Android diary app."
			/>
			<ShortStory story={lettersplus} />
		</>
	);
}
