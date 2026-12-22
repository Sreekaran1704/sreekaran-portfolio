import '../styles/globals.css';
import '../styles/newspaper.css';
import '../styles/reader.css';
import '../styles/mobile.css';
import '../styles/design.css';
import '../styles/connect-head-demo.css';
import '../styles/lookback-demo.css';
import '../styles/report.css';
import '../styles/rain.css';
import '../styles/smog.css';
import '../styles/southwest.css';
import { AnimatePresence } from 'framer-motion';
import DefaultLayout from '../components/layout/DefaultLayout';
import UseScrollToTop from '../hooks/useScrollToTop';

function MyApp({ Component, pageProps }) {
	return (
		<AnimatePresence>
			<div className="app-paper-bg transition duration-300">
				<DefaultLayout>
					<Component {...pageProps} />
				</DefaultLayout>
				<UseScrollToTop />
			</div>
		</AnimatePresence>
	);
}

export default MyApp;
