import Client from 'client';
import { Analytics } from 'analytics';
import { buildMetadata } from 'lib/metadata';

import 'styles/globals.scss';

export const metadata = buildMetadata({
  suffix: `Software Developer`,
  description: `My name is Oleksii Kachan and I'm a software developer`,
  path: ``,
});

type RootLayoutProps = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en">
    <body id="root">
      <Analytics />
      <Client>{children}</Client>
    </body>
  </html>
);

export default RootLayout;
