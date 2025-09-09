import React from 'react'

const Experience = (props) => {
  return (
    <div className="timeline grid timeline__description">
      <div className="timeline__item description">
        <ul>
          {props.desc.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>
    </div>

  )
}

export default Experience
