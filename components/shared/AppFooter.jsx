import { useCallback, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import AppFooterCopyright from './AppFooterCopyright';

const DeliveryIntro = dynamic(() => import('../home/DeliveryIntro'), { ssr: false });

function AppFooter() {
	const { pathname } = useRouter();
	const [playing, setPlaying] = useState(false);
	const stop = useCallback(() => setPlaying(false), []);

	return (
		<footer className="np-footer">
			<div className="np-wrap">
				<AppFooterCopyright />
				{pathname === '/' && (
					<button type="button" className="np-replay" onClick={() => setPlaying(true)}>
						Watch this paper get delivered
					</button>
				)}
			</div>
			{playing && <DeliveryIntro onEnd={stop} />}
		</footer>
	);
}

export default AppFooter;
