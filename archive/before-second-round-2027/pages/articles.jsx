import Writing from '../components/articles/Writing';
import PagesMetaHead from '../components/PagesMetaHead';

function articles() {
	return (
		<div className="articles-page">
			<PagesMetaHead title="Articles" />

			<div>
				<Writing />
			</div>
		</div>
	);
}

export default articles;