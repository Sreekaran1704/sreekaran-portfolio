import ArticlesGrid from '../components/articles/ArticlesGrid';
import PagesMetaHead from '../components/PagesMetaHead';

function articles() {
	return (
		<div className="articles-page">
			<PagesMetaHead title="Articles" />

			<div>
				<ArticlesGrid />
			</div>
		</div>
	);
}

export default articles;