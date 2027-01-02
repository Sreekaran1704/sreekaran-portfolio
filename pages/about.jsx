import About from '../components/about/About';
import PagesMetaHead from '../components/PagesMetaHead';

function about() {
	return (
		<div>
			<PagesMetaHead title="About Me" />

			<div>
				<About />
			</div>
		</div>
	);
}

export default about;