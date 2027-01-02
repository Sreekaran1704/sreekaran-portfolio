import dynamic from 'next/dynamic';
import { TryIt } from '../../../components/projects/LightStory';
import { storyProps } from '../../../lib/lightStory';

const ConnectHeadDemo = dynamic(() => import('../../../components/projects/ConnectHeadDemo'));

export default function TryConnectHead({ story }) {
	return <TryIt story={story} title="Go on, press something" line="A working copy of both apps, with sample music. You don’t need the headphones."><div className="reader"><ConnectHeadDemo /></div></TryIt>;
}

export const getStaticProps = storyProps('connect-head-sony-ult-wear');
