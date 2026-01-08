import React from 'react'

const ProjectCard = ({name,link,techs}) => {
  return (
    <div className='project-card'>
        <h1 className="name">
            {name}
        </h1>
        <h3>using : {techs}</h3>
        <button><a href={link}>view project</a></button>
    </div>
  )
}

export default ProjectCard