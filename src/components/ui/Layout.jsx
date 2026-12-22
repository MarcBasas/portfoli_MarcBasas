import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "./Header";
import Footer from "./Footer";
import CookieBanner from "./CookieBanner";
import { ContactProvider } from "../../utils/ContactContext";
import { getConsent, loadAnalytics } from "../../utils/analytics";
import "./Layout.css";

/**
 * Componente Layout que proporciona la estructura base de la aplicación
 * @component
 * @description Componente que envuelve toda la aplicación, proporcionando la estructura base con Header y Footer
 * @returns {JSX.Element} El componente Layout renderizado
 */
const Layout = () => {
  const { pathname } = useLocation();
  const [showCookies, setShowCookies] = useState(false);

  useEffect(() => {
    // El HTML pre-renderizado no debe incluir el aviso ni la analítica
    if (navigator.userAgent.includes("ReactSnap")) return;
    const consent = getConsent();
    if (consent === "granted") loadAnalytics();
    if (!consent) setShowCookies(true);
  }, []);

  return (
    <ContactProvider>
      <Helmet>
        <html lang="en" />
        <meta name="theme-color" content="#e5ff70" />
      </Helmet>

      <div className={`layout${pathname === "/" ? "" : " layout--light"}`} role="document">
        <Header />
        <main role="main">
          <Outlet />
        </main>
        <Footer onCookieSettings={() => setShowCookies(true)} />
        {showCookies && <CookieBanner onClose={() => setShowCookies(false)} />}
      </div>
    </ContactProvider>
  );
};

export default Layout;
