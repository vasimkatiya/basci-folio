import React from 'react'

const SkillCard = ({icon,technology}) => {
  return (
    <div className="skill-card">
        <div className="logo">
            {icon}
        </div>
        <h1>{technology}</h1>
    </div>
  )
}

export default SkillCard