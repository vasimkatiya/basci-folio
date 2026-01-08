import React from 'react'
import ProjectCard from '../components/ProjectCard';

const Project = () => {

    const projects = [
        {
            name:"Shopping cart",
            techs:"react js,css",
            link:"https://vasimart.netlify.app/"
        },
        {
            name:"battle ships",
            techs:"javascript,css,html",
            link:"https://battle-ship83.netlify.app/"
        },
        {
            name:"cheff up",
            techs:"javascript,tailwind",
            link:"https://cheffup.netlify.app/"
        }
    ];

  return (
    <div className="project">
        <h1 className="heading">
            projects
        </h1>
        <div className="project-container">
            {projects.map((e)=>{
                return <ProjectCard name={e.name} techs={e.techs} link={e.link} />
            })}      
        </div>
    </div>
  )
}

export default Project