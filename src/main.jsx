import { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ProjectsProvider } from "./contexts/ProjectsContext";

import "./styles/index.css"
import ScrollToTop from "./utils/ScrollToTop";
import Layout from "./components/ui/Layout";
import Landing from "./pages/Landing";
import ProjectPage from "./pages/ProjectPage";
import About from "./pages/About";
import Legal from "./pages/Legal";
import NotFoundPage from "./pages/NotFoundPage";

// Solo se descarga al entrar en el panel
const AdminPage = lazy(() => import("./pages/AdminPage"));

// Los enlaces antiguos (/#/about) y /index.html pasan a su URL actual
const { hash, pathname } = window.location;
if (hash.startsWith("#/")) {
  window.history.replaceState(null, "", hash.replace(/^#\/+/, "/"));
} else if (pathname === "/index.html") {
  window.history.replaceState(null, "", "/");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <ProjectsProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Ruta independiente para el panel de administración */}
          <Route path="/Admin1997" element={<Suspense fallback={null}><AdminPage /></Suspense>} />
          
          {/* Rutas con layout normal */}
          <Route element={<Layout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/project/:slug" element={<ProjectPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProjectsProvider>
  </HelmetProvider>
);
