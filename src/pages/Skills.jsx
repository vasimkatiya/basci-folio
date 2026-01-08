import React from 'react'
import SkillCard from '../components/SkillCard'
import { FaJsSquare } from "react-icons/fa";
import { FaHtml5 } from "react-icons/fa6";
import { FaCss3 } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiPhp } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";
const Skills = () => {

    const Skills = [
        {
            icon:<FaJsSquare />,
            tech:"JavaScript",
            class:"js"
        },
        {
            icon:<FaHtml5 />,
            tech:"HTML",
            class:"html logo"
        },
        {
            icon:<FaCss3 />,
            tech:"CSS",
            class:"css logo"
        },
        {
            icon:<RiTailwindCssFill />,
            tech:"Tailwind CSS",
            class:"tcss logo"
        },
        {
            icon:<SiPhp />,
            tech:"PHP",
            class:"php logo"
        },
        {
            icon:<FaReact />,
            tech:"React JS",
            class:"react logo"
        },
        {
            icon:<BiLogoPostgresql />,
            tech:"PostGreSQL",
            class:"sql logo"
        }
    ]

  return (
    <div className="skills">
        <h1 className='heading'>
            skills
        </h1>
        <h2>i used this technologies.</h2>
        <div className="skill-container">
           {Skills.map((e)=>{
            return <SkillCard icon={e.icon} technology={e.tech} />
           })}
        </div>
    </div>
  )
}

export default Skills