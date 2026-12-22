// Google Analytics solo se carga si el visitante acepta sus cookies
const GA_ID = 'G-7CXW59YN8C';
const STORAGE_KEY = 'analyticsConsent';

/** @returns {'granted' | 'denied' | null} null si todavía no ha elegido */
export const getConsent = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // Almacenamiento bloqueado por el navegador
  }
};

export const loadAnalytics = () => {
  window[`ga-disable-${GA_ID}`] = false;
  if (window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  // gtag.js necesita el objeto arguments, no un array
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
};

const removeAnalyticsCookies = () => {
  const domain = window.location.hostname.split('.').slice(-2).join('.');
  document.cookie.split('; ').map((cookie) => cookie.split('=')[0]).filter((name) => name.startsWith('_ga'))
    .forEach((name) => {
      document.cookie = `${name}=; max-age=0; path=/`;
      document.cookie = `${name}=; max-age=0; path=/; domain=.${domain}`;
    });
};

export const saveConsent = (isGranted) => {
  try {
    localStorage.setItem(STORAGE_KEY, isGranted ? 'granted' : 'denied');
  } catch {
    // Sin almacenamiento, la elección vale solo para esta visita
  }

  if (isGranted) {
    loadAnalytics();
  } else {
    window[`ga-disable-${GA_ID}`] = true;
    removeAnalyticsCookies();
  }
};
