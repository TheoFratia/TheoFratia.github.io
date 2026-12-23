import { useState } from "react";
import { projects } from "../constants";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isHovered, setIsHovered] = useState(false);

  const toggleFilter = (category) => {
    setActiveFilter(category);
  };

  const isFilterActive = (category) => activeFilter === category;

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All") {
      return true; // Afficher tous les projets si "All" est actif
    } else {
      return project.category === activeFilter;
    }
  });

  return (
    <section className="max-container">
      <h1 className="head-text">
        Mes{" "}
        <span className="blue-gradient_text drop-shadow font-semibold">
          Projets
        </span>
      </h1>

      <p className="text-slate-500 mt-2 leading-relaxed">
        Lors de mes différentes formations ou bien durant mon temps libre, j'ai eu l'occasion de réaliser plusieurs projets. Vous pouvez retrouver ci-dessous une liste de mes différents projets dans tous les domaines du développement.
      </p>

      <div className="flex gap-4 mt-6">
        <button
          className={`filter-btn ${isFilterActive("All") ? "active-filter" : ""}`}
          onClick={() => toggleFilter("All")}
        >
          All
        </button>
        <button
          className={`filter-btn ${isFilterActive("Mobile") ? "active-filter" : ""}`}
          onClick={() => toggleFilter("Mobile")}
        >
          Mobile
        </button>
        <button
          className={`filter-btn ${isFilterActive("Jeux") ? "active-filter" : ""}`}
          onClick={() => toggleFilter("Jeux")}
        >
          Jeux Vidéo
        </button>
        <button
          className={`filter-btn ${isFilterActive("Web") ? "active-filter" : ""}`}
          onClick={() => toggleFilter("Web")}
        >
          Web
        </button>
      </div>

      <div className="flex flex-wrap my-20 gap-5">
        {filteredProjects.map((project) => (
          <a href={project.link} target="_blank" rel="noopener noreferrer" key={project.name}>
            <div className={` w-full  rounded-lg px-3 py-3 ${isHovered ? 'hover-effect' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}>
              <div className="flex flex-row">
                <img
                  src={project.iconUrl}
                  alt="project image"
                  className="w-25 max-w-[25%] h-full object-contain rounded-lg max-h-[300px]"
                />
                <div className="ml-5">
                  <h4 className="text-2xl font-poppins font-semibold">
                    {project.name}
                  </h4>
                  <p className="mt-2 text-slate-500">{project.description}</p>
                  <div className="mt-5 flex items-center gap-2 font-poppins">
                    {project.technologies && project.technologies.length > 0 ? (
                    project.technologies.map((technology) => (
                      <p
                        key={technology}
                        className="text-slate-500 bg-[#5FC2BA] rounded-full px-2 py-1 text-sm"
                      >
                        {technology}
                      </p>
                    ))
                    ) : (
                      <p className="text-slate-500 bg-[#5FC2BA] rounded-full px-2 py-1 text-sm">Aucune technologie spécifiée</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
