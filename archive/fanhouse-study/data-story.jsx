import FanhouseStudy from '../../../components/projects/FanhouseStudy';
import { caseProps } from '../../../lib/caseStudy';

export default function StudyPage({ study }) {
  return <FanhouseStudy view={1} study={study} />;
}

export const getStaticProps = caseProps('fanhouse-membership-analysis');
