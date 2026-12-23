import Client from 'client';
import { Analytics } from 'analytics';
import { buildMetadata } from 'lib/metadata';

import 'styles/globals.scss';

export const metadata = buildMetadata({ path: `` });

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
