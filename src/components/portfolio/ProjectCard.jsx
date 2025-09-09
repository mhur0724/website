import React from 'react';
const ProjectCard = ({ project, selected, visible, handleButtonClick }) => {
  if (selected === null) return null;

  return (
    <div className={`work__information__container ${visible ? 'show' : 'hide'}`}>
      <div className="work__information__content">
        <div>
            <ul className='tech__stack'>
                {project.stack.map(stackItem => (
                    <li className='tech__stack__item'>{stackItem}</li>
                ))}
            </ul>
            <span><h1>Description:</h1> <p>{project.description}</p></span>
        </div>
        <button className="work__information__button" onClick={handleButtonClick}>x</button>
      </div>
    </div>
  );
};

export default ProjectCard
