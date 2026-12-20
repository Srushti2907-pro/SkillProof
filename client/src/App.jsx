
import { useState } from "react";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PublicPortfolio from "./pages/PublicPortfolio";
import "./App.css";

function App() {
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
 if (window.location.pathname.startsWith("/portfolio/"))
   return <PublicPortfolio />;
  if (showRegister) {
  return <Register />;
}

if (showDashboard) {
  return <Dashboard />;
}

if (showLogin) {
  return <Login onLogin={() => setShowDashboard(true)} />;
}
  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">SkillProof<span>.</span></h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
        </div>

        <div className="nav-buttons">
          <button
  className="login-btn"
  onClick={() => setShowLogin(true)}
>
  Login
</button>
          <button
  className="register-btn"
  onClick={() => setShowRegister(true)}
>
  Register
</button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tag">YOUR SKILLS, YOUR IDENTITY</p>

          <h1>
            Show Your Skills.
            <br />
            <span>Prove Your Growth.</span>
          </h1>

          <p className="description">
            Create your own digital portfolio. Showcase your skills,
            projects and certificates all in one place.
          </p>

          <button
  className="get-started"
  onClick={() => setShowRegister(true)}
>
  Get Started →
</button>
        </div>

        <div className="hero-card">
          <div className="card-icon">✦</div>
          <h2>Build Your Future</h2>
          <p>Your achievements deserve to be seen.</p>

          <div className="skill">
            <span>Web Development</span>
            <span>85%</span>
          </div>
          <div className="progress">
            <div style={{ width: "85%" }}></div>
          </div>

          <div className="skill">
            <span>Java Programming</span>
            <span>75%</span>
          </div>
          <div className="progress">
            <div style={{ width: "75%" }}></div>
          </div>

          <div className="skill">
            <span>UI/UX Design</span>
            <span>65%</span>
          </div>
          <div className="progress">
            <div style={{ width: "65%" }}></div>
          </div>
        </div>
      </section>
<section className="about" id="about">
  <div className="about-content">
    <p className="tag">ABOUT SKILLPROOF</p>
    <h2>Your Growth Deserves Recognition.</h2>
    <p>
      SkillProof helps students build a professional digital identity
      by bringing their skills, projects and certificates together
      in one shareable portfolio.
    </p>
  </div>
</section>
      <section className="features" id="features">
        <h2>Everything you need to stand out.</h2>
        <p>Showcase what makes you unique.</p>

        <div className="feature-list">
          <div className="feature-box">
            <h3>Skills</h3>
            <p>Highlight your technical and professional skills.</p>
          </div>

          <div className="feature-box">
            <h3>Projects</h3>
            <p>Display your work and GitHub projects.</p>
          </div>

          <div className="feature-box">
            <h3>Certificates</h3>
            <p>Showcase your certifications and achievements.</p>
          </div>
        </div>
      </section>
      <footer className="footer">
  <h2>SkillProof<span>.</span></h2>
  <p>Show Your Skills. Prove Your Growth.</p>
  <p>Build your future, one achievement at a time.</p>
  <div className="footer-bottom">
    © 2026 SkillProof. All rights reserved.
  </div>
</footer>
    </div>
  );
}

export default App;
