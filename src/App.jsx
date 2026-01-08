import React, {useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Project from './pages/Project'
import Contact from './pages/Contact'

const App = () => {

  const [name, setName] = useState("");
  const [emial, setEmial] = useState("");
  const [desc, setDesc] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);  
  

  return (
    <div className="app">
      {/* home */}
      <div id="home">
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <div className="home">
        <Home />
        </div>
      </div>
      {/* about */}
      <div id="about">
        <About />
      </div>
      {/* skills */}
      <div id="skills">
        <Skills />
      </div>
      {/* project */}
      <div id="project">
      <Project />
      </div>
      {/* contact */}
      <div id="contact">
        <Contact name={name} setName={setName} email={emial} setEmail={setEmial} desc={desc} setDesc={setDesc} />
      </div>
    </div>
  )
}

export default App