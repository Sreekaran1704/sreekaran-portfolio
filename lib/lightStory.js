import { caseStudies } from '../data/caseStudies';
import { stories } from '../data/lightStories';

// A getStaticProps for one project's long version: the browser downloads its words and not the other thirteen.
// `board` is the list of ideas kept, changed and cut. Import this from pages only.
export const storyProps = (id) => () => ({ props: { story: stories.find(({ url }) => url === `/projects/${id}`), board: caseStudies[id].board } });
