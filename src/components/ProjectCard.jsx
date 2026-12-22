import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import portraitImages from "../data/portraitImages.json";
import "./ProjectCard.css";

// Versión recortada en vertical para móvil (scripts/portrait-images.js), si existe
const getPortrait = (image) => {
  const name = image.split("/").pop();
  return portraitImages.includes(name) ? `/img/portrait/${name.replace(/\.\w+$/, ".webp")}` : null;
};

const ProjectCard = ({ data, isPriority = false }) => {
  const { title, description, previewImage, slug } = data;
  const portrait = getPortrait(previewImage);

  return (
    <Link 
      to={`/project/${slug}/`} 
      className="project-card" 
      aria-label={`View ${title} project - Marc Basas Portfolio - Web Developer Portfolio`}
      itemScope
      itemType="https://schema.org/CreativeWork"
    >
      <div className="project-image-container">
        <picture>
          {portrait && <source media="(max-aspect-ratio: 3/5)" srcSet={portrait} />}
          <img
            src={previewImage}
            alt={`Preview of ${title} project - Marc Basas Portfolio - Web Developer Portfolio`}
            loading="eager"
            fetchPriority={isPriority ? "high" : "low"}
            decoding="async"
            className="project-image"
            itemProp="image"
          />
        </picture>
        <div className="overlay" />
      </div>
      <div className="project-text">
        <h2 itemProp="name">{title}</h2>
        <meta itemProp="description" content={description} />
      </div>
    </Link>
  );
};

ProjectCard.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    previewImage: PropTypes.string.isRequired,
    slug: PropTypes.string.isRequired,
  }).isRequired,
  isPriority: PropTypes.bool,
};

export default ProjectCard;
