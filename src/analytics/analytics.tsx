'use client';

import { useEffect } from 'react';
import { Analytics as VercelAnalytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { isBot } from './bot-detection';
import { loadGtm } from './gtm';

export const Analytics = () => {
  useEffect(() => {
    const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
    if (!gtmId || isBot(window.navigator.userAgent)) return;
    loadGtm(gtmId);
  }, []);

  return (
    <>
      <VercelAnalytics />
      <SpeedInsights />
    </>
  );
};
