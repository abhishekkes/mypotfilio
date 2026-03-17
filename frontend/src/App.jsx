import React from 'react'
import './App.css'

const App = () => {
  return (
    <div className="container">

      {/* Hero Section */}
      <section className="hero">
        <h1>Abhishek Kesharwani</h1>
        <p>Frontend Developer | React Enthusiast</p>
      </section>

      {/* About Section */}
      <section className="card">
        <h2>About Me</h2>
        <p>
          I am a passionate developer with interest in building modern web
          applications using React, Node.js and Spring Boot.
        </p>
      </section>

      {/* Personal Info */}
      <section className="card">
        <h2>Personal Details</h2>
        <p><strong>Age:</strong> 24</p>
        <p><strong>City:</strong> Indore</p>
        <p><strong>Email:</strong> abhishek@email.com</p>
      </section>

      {/* Skills */}
      <section className="card">
        <h2>Skills</h2>
        <ul>
          <li>React.js</li>
          <li>JavaScript</li>
          <li>Spring Boot</li>
          <li>Node.js</li>
          <li>HTML & CSS</li>
        </ul>
      </section>

      {/* Projects */}
      <section className="card">
        <h2>Projects</h2>
        <ul>
          <li>Employee Management System</li>
          <li>Course Management API</li>
          <li>Portfolio Website</li>
        </ul>
      </section>

      {/* Contact */}
      <section className="card contact">
        <h2>Contact Me</h2>
        <button>Email Me</button>
      </section>

    </div>
  )
}

export default App