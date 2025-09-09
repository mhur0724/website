import React from 'react'

const ProjectsCard = ({selected, id, image, title, link, github, handleSelect}) => {
  return (
    <div className={`work__card ${selected == id ? 'selected' : ""}`} key={id} onClick={() => handleSelect(id)}>
        <div className="work__thumbnail">
        <img src={image} alt="" className="work__img" />
        <div className="work__mask"></div>
        </div>

        <h3 className="work__title">{title}</h3>
        <div className="links__container">
        <a href={link} target="_blank" rel="noreferrer" className="work__button">
            <i className="icon-link work__button-icon"></i>
        </a>
        <a href={github} target="_blank" rel="noreferrer" className="work__button">
            <i className="icon-social-github work__button-icon"></i>
        </a>
        </div>
    </div>
  )
}

export default ProjectsCard
