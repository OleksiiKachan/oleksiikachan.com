import { buildMetadata } from 'lib/metadata';
import { about } from 'data/about';
import AboutScene from 'scenes/about';

export const metadata = buildMetadata({ path: `/about` });

const AboutPage = () => <AboutScene data={about} />;

export default AboutPage;
