import Head from 'next/head';
import { useRouter } from 'next/router';

// Link previews (LinkedIn, WhatsApp, iMessage, X…) need absolute URLs.
const SITE_URL = 'https://sreekaran-portfolio.vercel.app';
// Apps remember a share picture by its address. Raise this after running design/share.js.
const SHARE_VERSION = 5;
const SITE_NAME = 'Sreekaran Reddy Portfolio';

const DEFAULTS = {
	title: 'Sreekaran Reddy',
	keywords: 'data analyst, data scientist, SQL, Python, Tableau, causal inference, forecasting, machine learning, portfolio',
	description: 'I’m Sreekaran Reddy, a data analyst and data scientist who also designs. See the app I built to write to your future self, and what 33 months of flights say about Southwest’s assigned seats.',
	image: '/og/home.jpg',
	imageAlt: 'Sreekaran Reddy Portfolio. Data scientist by training, designer by habit. A letter folded into a paper plane flies past the moon, seen through a window at night.',
};

// The layout renders this with the defaults and each page renders it again
// with its own values; the keys make the page's tags replace the layout's.
function PagesMetaHead({
	title = DEFAULTS.title,
	keywords = DEFAULTS.keywords,
	description = DEFAULTS.description,
	image = DEFAULTS.image,
	imageAlt = DEFAULTS.imageAlt,
}) {
	const { asPath } = useRouter();
	const path = asPath.split(/[?#]/)[0];
	const url = `${SITE_URL}${path === '/' ? '' : path}`;
	const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}?v=${SHARE_VERSION}`;

	return (
		<Head>
			<meta name="viewport" content="width=device-width, initial-scale=1" />
			<meta charSet="utf-8" />
			<title>{title}</title>
			<meta key="description" name="description" content={description} />
			<meta key="keywords" name="keywords" content={keywords} />
			<link key="canonical" rel="canonical" href={url} />

			<meta key="og:type" property="og:type" content="website" />
			<meta key="og:site_name" property="og:site_name" content={SITE_NAME} />
			<meta key="og:url" property="og:url" content={url} />
			<meta key="og:title" property="og:title" content={title} />
			<meta key="og:description" property="og:description" content={description} />
			<meta key="og:image" property="og:image" content={imageUrl} />
			<meta key="og:image:width" property="og:image:width" content="1200" />
			<meta key="og:image:height" property="og:image:height" content="630" />
			<meta key="og:image:alt" property="og:image:alt" content={imageAlt} />

			<meta key="twitter:card" name="twitter:card" content="summary_large_image" />
			<meta key="twitter:title" name="twitter:title" content={title} />
			<meta key="twitter:description" name="twitter:description" content={description} />
			<meta key="twitter:image" name="twitter:image" content={imageUrl} />
			<meta key="twitter:image:alt" name="twitter:image:alt" content={imageAlt} />

			<link key="icon" rel="icon" href="/icon-32.png?v=11" type="image/png" sizes="32x32" />
			<link key="icon-16" rel="icon" href="/icon-16.png?v=11" type="image/png" sizes="16x16" />
			<link key="apple-touch-icon" rel="apple-touch-icon" href="/apple-touch-icon.png?v=11" />
			<link key="manifest" rel="manifest" href="/site.webmanifest" />
			<meta key="theme-color" name="theme-color" content="#ece8e0" />
		</Head>
	);
}

export default PagesMetaHead;
