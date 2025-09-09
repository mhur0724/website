import "./portfolio.css";
import ProjectsData from "./ProjectsData";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectsCard from "./ProjectsCard";
const Portfolio = () => {
  const [selected, setSelected] = useState(null);
  const [visible, setVisible] = useState(false);

  const handleButtonClick = () => {
    setVisible(false); // fade out
    setTimeout(() => {
      setSelected(null); // unmount after animation
    }, 400); // match CSS transition
  };

  const handleSelect = (index) => {
    if (selected === null) {
      // first time selection: fade in container
      setSelected(index);
      setVisible(true);
    } else {
      // just swap content — don't hide or fade
      setSelected(index);
    }
  };
  return (
    <section className="work container section" id="work">
      <h2 className="section__title">Recent Works</h2>
        <div className="work__container grid">
          {ProjectsData.map((project) => (
            <ProjectsCard
              key={project.id}
              id={project.id}
              image={project.image}
              title={project.title}
              link={project.link}
              github={project.github}
              selected={selected}
              handleSelect={handleSelect}
            />
          ))}
        </div>
        <ProjectCard 
          selected={selected} 
          visible={visible} 
          handleButtonClick={handleButtonClick} 
          project={ProjectsData[selected]}
        />

    </section>
  );
};

export default Portfolio;
