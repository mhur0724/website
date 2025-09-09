import { useEffect, useState } from "react";
import "./resume.css";
import ExperiencesData from "./ExperiencesData";
import ExperiencesCard from './ExperiencesCard'
import Experience from "./Experience";

const Resume = () => {
  const [chosenExperience, setChosenExperience] = useState(ExperiencesData[0]);

  const handleClick = (id) => {
    const selected = ExperiencesData.find((exp) => exp.id === id);
    setChosenExperience(selected);
  }
  
  return (
    <section className="resume container section" id="resume">
      <h2 className="section__title">Experience</h2>

      <div className="resume__container grid">
        <div className="timeline grid">
          {ExperiencesData.map((experience) => {
              return (
                <ExperiencesCard
                  key={experience.id}
                  icon={experience.icon}
                  title={experience.title}
                  year={experience.year}
                  company={experience.company}
                  id={experience.id}
                  desc={experience.desc}
                  handleClick={() => handleClick(experience.id)}
                  chosen={chosenExperience.id === experience.id}
                />
              );
          })}
        </div>
        <Experience
          desc={chosenExperience.desc}
        />
      </div>

    </section>
  );
};

export default Resume;
