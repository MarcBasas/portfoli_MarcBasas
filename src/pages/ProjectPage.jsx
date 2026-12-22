import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PropTypes from "prop-types";

import { useProjects } from "../contexts/ProjectsContext";
import LiveEditor from "../components/LiveEditor";
import GameFrame from "../components/GameFrame";
import VideoPlayer from "../components/projectComponents/VideoPlayer";
import ProjectUnderDevelopment from "../components/ui/ProjectUnderDevelopment";
import NotFoundPage from "./NotFoundPage";
import "./ProjectPage.css";
import useIsMobile from "../utils/UseIsMobile";
import ExternalLinkIcon from "../components/ExternalLinkIcon";
import { SITE_URL } from "../utils/config";

const ProjectLink = ({ url }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    Visit the web <ExternalLinkIcon style={{ marginLeft: 4, verticalAlign: 'middle' }} />
  </a>
);

ProjectLink.propTypes = {
  url: PropTypes.string.isRequired,
};

const ProjectGitLink = ({ git }) => (
  <a
    href={git}
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    Here is the code in GitHub <ExternalLinkIcon style={{ marginLeft: 4, verticalAlign: 'middle' }} />
  </a>
);

ProjectGitLink.propTypes = {
  git: PropTypes.string.isRequired,
};

const ProjectPage = () => {
  const { slug } = useParams();
  const { projects } = useProjects();
  const project = useMemo(() => {
    const allProjects = [...projects.web, ...projects.games];
    const foundProject = allProjects.find((p) => p.slug === slug);
    return foundProject;
  }, [slug, projects]);

  const stableProject = useMemo(() => {
    if (!project) return null;
    

    return {
      ...project,
      files: project.files ? { ...project.files } : undefined
    };
  }, [
    project?.id, 
    project?.title, 
    project?.files?.html, 
    project?.files?.css, 
    project?.files?.js,
    project?.slug,
    project?.category
  ]);
  const isMobile = useIsMobile();

  if (!project) {
    return <NotFoundPage />;
  }

  const isConstelations = project.slug === "constellations";

  return (
    <div 
      className="project-page"
      role="region"
      aria-label={`${project.title} - Project Details - Marc Basas Portfolio`}
      itemScope
      itemType="https://schema.org/CreativeWork"
    >
      <Helmet>
        {/* Título, descripción, autor*/}
        <title translate="no">{project.title} | Marc Basas</title>
        <meta name="description" content={project.description} />
        <meta name="keywords" content={project.keywords} />
        <meta name="author" content="Marc Basas" />

        {/* Open Graph*/}
        <meta property="og:title" content={`${project.title} | Portfolio de Marc Basas`} />
        <meta property="og:description" content={project.description} />
        {project.previewImage && (
          <meta property="og:image" content={new URL(project.previewImage, SITE_URL).href} />
        )}

        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/project/${project.slug}/`} />

        {/* Twitter*/}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${project.title} | Portfolio de Marc Basas`} />
        <meta name="twitter:description" content={project.description} />
        {project.previewImage && (
          <meta name="twitter:image" content={new URL(project.previewImage, SITE_URL).href} />
        )}

        {/* Canonical*/}
        <link rel="canonical" href={`${SITE_URL}/project/${project.slug}/`} />
      </Helmet>

      <div 
        className="project-content"
        itemScope
        itemType="https://schema.org/WebPage"
      >
        <h1 
          className="project-title"
          itemProp="name"
          translate="no"
        >
          {project.titleMin}
        </h1>

        <p 
          className="project-description"
          itemProp="description"
        >
          {project.description}
        </p>

        <div className="project-dynamic-content">
          {/* PROJECT UNDER DEVELOPMENT */}
          {project.finished === false && (
            <ProjectUnderDevelopment previewImage={project.previewImage} />
          )}
          
          {/* Contenido normal solo si el proyecto está terminado */}
          {project.finished !== false && (
            <>
              {/* VIDEO para Constelations solo en móvil */}
              {isConstelations && isMobile && project.video && (
                <VideoPlayer src={project.video} poster={project.poster || project.previewImage} />
              )}
              {/* VIDEO para otros proyectos */}
              {!isConstelations && project.video && (
                <VideoPlayer src={project.video} poster={project.poster || project.previewImage} />
              )}
              {/* WEB DEMO */}
              {project.category === "demo" && typeof project.files === "object" && <LiveEditor project={stableProject} />}
              {/* GAMES: Constelations solo en escritorio, otros juegos igual que antes */}
              {((isConstelations && !isMobile) || (!isConstelations && project.url && project.slug && project.category !== "demo" && project.category !== "final")) && (
                <GameFrame title={project.title} url={project.url} />
              )}
              {/* LINKS */}
              <div className="project-links-row">
                {/* Juegos: solo enlace GitHub */}
                {project.git && (project.category === undefined || project.category === "games") && (
                  <ProjectGitLink git={project.git} />
                )}
                {/* Web final: solo enlace al sitio */}
                {project.category === "final" && project.url && (
                  <ProjectLink url={project.url} />
                )}
                {/* Web demo: ningún enlace */}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProjectPage);

