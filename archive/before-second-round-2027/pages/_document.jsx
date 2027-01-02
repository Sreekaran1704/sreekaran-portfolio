import { Html, Head, Main, NextScript } from 'next/document';

// Applies the saved print edition before first paint (see EditionToggle).
// An ?edition=colour or ?edition=bw link sets it, so an edition can be shared.
const EDITION_SCRIPT =
	"(function(){try{var ok=['colour','bw'];var q=new URLSearchParams(location.search).get('edition');if(ok.indexOf(q)>-1){localStorage.setItem('np-edition',q);}if(localStorage.getItem('np-edition')==='bw'){document.documentElement.setAttribute('data-edition','bw');}}catch(e){}})();";

export default function Document() {
	return (
		<Html lang="en">
			<Head>
				<script dangerouslySetInnerHTML={{ __html: EDITION_SCRIPT }} />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}
