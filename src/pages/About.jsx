import React from 'react'
import EduCard from '../components/EduCard'

const About = () => {
  return (
        <>
    <div className="about">
        <h1>
            About Me : 
        </h1>
{/* passionate web developer who enjoys building modern, interactive, and user-focused web applications.
I specialize in JavaScript and React, with a strong interest in animations, clean UI design, and scalable code architecture.

I focus on writing maintainable, modular code and turning complex ideas into smooth digital experiences.
Whether it’s a small component or a complete application, I enjoy solving problems and improving performance and usability. */}
        <div className="about-contant">
            <h2>i'm vasim katiya </h2>
            
            <h3>

                     passionate web developer who enjoys building modern, interactive, and user-focused web applications.
                     I specialize in JavaScript and React, with a strong interest in animations, clean UI design, and scalable code architecture.

                     I focus on writing maintainable, modular code and turning complex ideas into smooth digital experiences.
                     Whether it’s a small component or a complete application, I enjoy solving problems and improving performance and usability. 

                    Currently, I’m expanding my skills in React, Node.js, and backend development to become a full-stack developer.
            </h3>
            
        </div>
    </div>

        <div className="education-section">
            <h1>education :</h1>
            <div className="education-card">

            <EduCard qualifiaction={"10th class"} percentages={"63.33%"} />
            <EduCard qualifiaction={"12th class"} percentages={"85.29%"} />
            <EduCard qualifiaction={"BCA sem-4"} percentages={"continue"} />
            </div>
        </div>
        </>
  )
}

export default About