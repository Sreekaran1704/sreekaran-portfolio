import { caseStudies } from '../data/caseStudies';

// A getStaticProps for one case study: its page gets its own brief and board,
// and the browser never downloads the other thirteen. Import it from pages only.
export const caseProps = (url) => () => ({ props: { study: caseStudies[url] } });
