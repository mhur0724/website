import React from "react";
const ExperiencesCard = ({icon, title, year, company, id, desc, chosen, handleClick}) => {

  return (
    <div className="timeline__item" >
      <i className={icon}></i>
      <div className={`timeline__item__subcontainer ${chosen && 'chosen'}`} onClick={handleClick}>
        <span className="timeline__date">{year}</span>
        <h3 className="timeline__title">{title}</h3>
        <p className="timeline__text">{company}</p>
      </div>
      <div className={`timeline__item description mobile ${chosen ? 'show' : ''}`}>
        <ul>
        {desc.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
      </div>
    </div>
  );
};

export default ExperiencesCard;