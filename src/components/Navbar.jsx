import React from 'react'
import { TiThMenu } from "react-icons/ti";
const Navbar = ({menuOpen,setMenuOpen}) => {
  return (
    <>
    <div className="navbar">
        <header>

        <div className="logo">VK</div>
        <div className="icons" onClick={()=>{
            setMenuOpen(!menuOpen)
        }}>
        <TiThMenu />
        </div>
        <nav>
            <ul>
                <li><a href="#home">home</a></li>
                <li><a href="#about">about</a></li>
                <li><a href="#skills">skills</a></li>
                <li><a href="#project">projects</a></li>
                <li><a href="#contact">contact</a></li>
            </ul>
        </nav>
        </header>
    </div>
     <div className={menuOpen?"side-bar show":"side-bar"}>

    <ul>
        <li><a onClick={()=>{
            setMenuOpen(!menuOpen)
        }} href="#home">home</a></li>
        <li><a onClick={()=>{
            setMenuOpen(!menuOpen)
        }} href="#about">about</a></li>
        <li><a onClick={()=>{
            setMenuOpen(!menuOpen)
        }} href="#skills">skills</a></li>
        <li><a onClick={()=>{
            setMenuOpen(!menuOpen)
        }} href="#project">projects</a></li>
        <li><a onClick={()=>{
            setMenuOpen(!menuOpen)
        }} href="#contact">contact</a></li>
    </ul>
    </div>
    </>
  )
}

export default Navbar