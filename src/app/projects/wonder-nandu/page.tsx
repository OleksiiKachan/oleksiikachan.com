import { buildMetadata } from 'lib/metadata';
import { wonderNanduProject } from 'data/projects';
import { wonderNandu } from 'data/wonder-nandu';
import WonderNanduScene from 'scenes/wonder-nandu';

export const metadata = buildMetadata({
  suffix: wonderNanduProject.title,
  description: wonderNanduProject.shortDescription,
  path: `/projects/wonder-nandu`,
  shareImage: `/images/share/wonder-nandu.png`,
});

const WonderNanduPage = () => (
  <WonderNanduScene project={wonderNanduProject} data={wonderNandu} />
);

export default WonderNanduPage;
