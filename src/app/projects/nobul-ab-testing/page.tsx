import { buildMetadata } from 'lib/metadata';
import { nobulAbTesting } from 'data/nobul-ab-testing';
import { nobulAbTestingProject } from 'data/projects';
import NobulAbTestingScene from 'scenes/nobul-ab-testing';

export const metadata = buildMetadata({
  suffix: nobulAbTestingProject.title,
  description: nobulAbTesting.summary,
  path: `/projects/nobul-ab-testing`,
  shareImage: `/images/share/nobul-ab-testing.png`,
});

const NobulAbTestingPage = () => (
  <NobulAbTestingScene
    title={nobulAbTestingProject.title}
    data={nobulAbTesting}
  />
);

export default NobulAbTestingPage;
