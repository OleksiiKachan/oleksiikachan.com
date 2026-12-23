const SCRIPT_ID = `gtm-script`;

type DataLayerWindow = Window & { dataLayer?: Array<unknown> };

export const loadGtm = (gtmId: string): void => {
  if (document.getElementById(SCRIPT_ID)) return;

  const { dataLayer = [] } = window as DataLayerWindow;
  (window as DataLayerWindow).dataLayer = dataLayer;
  dataLayer.push({ 'gtm.start': Date.now(), event: `gtm.js` });

  const script = document.createElement(`script`);
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
  document.head.append(script);
};
