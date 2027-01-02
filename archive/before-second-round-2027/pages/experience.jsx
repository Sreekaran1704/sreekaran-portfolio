import Experience from '../components/experience/Experience';
import PagesMetaHead from '../components/PagesMetaHead';

function experience() {
	return (
		<div className="experience-page">
			<PagesMetaHead title="Experience" />

			<div>
				<Experience />
			</div>
		</div>
	);
}

export default experience;