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
import '../styles/story.css';
import '../styles/colour.css';
import '../styles/type.css';
import '../styles/states.css';
import '../styles/tabbar.css';
import '../styles/edition.css';
import '../lib/fonts';
import DefaultLayout from '../components/layout/DefaultLayout';
import UseScrollToTop from '../hooks/useScrollToTop';

function MyApp({ Component, pageProps }) {
	return (
		<div className="app-paper-bg">
			<DefaultLayout>
				<Component {...pageProps} />
			</DefaultLayout>
			<UseScrollToTop />
		</div>
	);
}

export default MyApp;
