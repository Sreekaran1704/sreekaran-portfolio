import FanhouseStudy from '../../../components/projects/FanhouseStudy';
import { caseProps } from '../../../lib/caseStudy';

export default function StudyPage({ study }) {
  return <FanhouseStudy view={2} study={study} />;
}

export const getStaticProps = caseProps('fanhouse-membership-analysis');
