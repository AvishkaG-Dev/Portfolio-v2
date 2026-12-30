import { useState } from "react";
import { Container } from "./styles";
import githubIcon from "../../assets/github.svg";
import LiveIcon from "../../assets/live-svgrepo-com.svg";
import { Reveal } from "../Reveal/Reveal";
import { Lightbox } from "../Lightbox/Lightbox";
import { projects } from "../../constants/index";

const INITIAL_COUNT = 6;

export function Project() {
  // Current image of each project, by position in the list
  const [imageIndex, setImageIndex] = useState(() => projects.map(() => 0));
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const step = (project: number, by: number) => {
    const count = projects[project].images.length;
    setImageIndex((prev) =>
      prev.map((image, i) => (i === project ? (image + by + count) % count : image))
    );
  };

  const displayedProjects = showAll ? projects : projects.slice(0, INITIAL_COUNT);
  const openProject = openIndex === null ? null : projects[openIndex];

  return (
    <Container id="project">
      <h2>Projects & Contributions</h2>
      <div className="projects">
        {displayedProjects.map((project, index) => (
          <Reveal key={project.title} className="project">
            <header>
              <div>
                <h3 className="Project-title">{project.title}</h3>
                <p className="Project-category">{project.Category}</p>
              </div>
              <div className="project-links">
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noreferrer">
                    <img src={githubIcon} alt={`${project.title} on GitHub`} />
                  </a>
                )}
                {project.liveLink && (
                  <a href={project.liveLink} target="_blank" rel="noreferrer">
                    <img src={LiveIcon} alt={`${project.title} live site`} />
                  </a>
                )}
              </div>
            </header>

            <div className="image-container">
              {project.images.length > 0 ? (
                <button
                  type="button"
                  className="image-button"
                  aria-label={`Enlarge ${project.title} screenshot`}
                  onClick={() => setOpenIndex(index)}
                >
                  <img
                    src={project.images[imageIndex[index]]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ) : (
                <div className="placeholder" aria-hidden="true">
                  {project.title}
                </div>
              )}
              {project.images.length > 1 && (
                <div className="image-controls">
                  <button
                    type="button"
                    aria-label={`Previous ${project.title} image`}
                    onClick={() => step(index, -1)}
                  >
                    ‹
                  </button>
                  <span>
                    {imageIndex[index] + 1} / {project.images.length}
                  </span>
                  <button
                    type="button"
                    aria-label={`Next ${project.title} image`}
                    onClick={() => step(index, 1)}
                  >
                    ›
                  </button>
                </div>
              )}
            </div>

            <p className="description">{project.description}</p>

            <ul className="tech-list">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="show-all-container">
        <button type="button" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show Less" : "View All Projects"}
        </button>
      </div>

      {openProject && openIndex !== null && (
        <Lightbox label={openProject.title} onClose={() => setOpenIndex(null)}>
          <h3>{openProject.title}</h3>
          <img
            src={openProject.images[imageIndex[openIndex]]}
            alt={`${openProject.title} screenshot ${imageIndex[openIndex] + 1}`}
          />
          {openProject.images.length > 1 && (
            <div className="actions">
              <button type="button" onClick={() => step(openIndex, -1)}>
                Prev
              </button>
              <button type="button" onClick={() => step(openIndex, 1)}>
                Next
              </button>
            </div>
          )}
        </Lightbox>
      )}
    </Container>
  );
}
