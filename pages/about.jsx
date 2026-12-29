import AboutMeBio from '../components/about/AboutMeBio';
import PagesMetaHead from '../components/PagesMetaHead';

function about() {
	return (
		<div>
			<PagesMetaHead title="About Me" />

			<div>
				<AboutMeBio />
			</div>
		</div>
	);
}

export default about;