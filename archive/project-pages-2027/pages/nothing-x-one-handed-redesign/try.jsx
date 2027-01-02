import { TryIt } from '../../../components/projects/LightStory';
import NothingTry from '../../../components/projects/NothingTry';
import { storyProps } from '../../../lib/lightStory';

export default function TryNothingX({ story }) {
	return <TryIt story={story} title="Try both versions" line="Their app and my redesign, made from real screens. Press the buttons, and see where your thumb has to go."><NothingTry /></TryIt>;
}

export const getStaticProps = storyProps('nothing-x-one-handed-redesign');
