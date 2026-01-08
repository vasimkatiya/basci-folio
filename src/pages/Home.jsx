import React from 'react'
import img from "../assets/me.jpeg";
const Home = () => {
  return (
    <>
    <div className="main">

    <div className="container">
        <div className="first">
            <div className="main-line">
            <h1>hi, I'm</h1>
            <h1>vasim katiya</h1>
            <h2>Front-end developer</h2>
            <h2>&</h2>
            <h2>web designer</h2>
            <h3>I build modern, interactive web experiences</h3>
            </div>

            {/* basic information */}
            <h4>
                Frontend Web Developer specializing in JavaScript, React, GSAP & UI animations
                Turning ideas into fast, responsive, and engaging websites.
            </h4>
            <div className="btns">
                <button className='project-btn'>
                    <a href="#project">view projects</a>
                </button>
                <button className='contact-btn'>
                    <a href="#contact">contact me</a>
                </button>
            </div>
        </div>
        <div className="second">
            <img src={img} alt="" />
        </div>
    </div>
    </div>
    </>
  )
}

export default Home