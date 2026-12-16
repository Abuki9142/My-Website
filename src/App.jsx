
import { useState } from "react";
import profileImg from "./assets/profile.jpg";
import "./App.css";

// SKILLS
const skills = [
  { name: "HTML5", level: "Web Structure", icon: "🌐" },
  { name: "CSS3", level: "Web Styling", icon: "🎨" },
  { name: "JavaScript", level: "Programming", icon: "⚡" },
  { name: "React", level: "Frontend Development", icon: "⚛️" },
  { name: "Git", level: "Version Control", icon: "🔧" },
  { name: "GitHub", level: "Code Collaboration", icon: "🐙" },
];

// PROJECTS
const projects = [
  {
    number: "01",
    name: "My Dream House",
    description:
      "A website project created as part of my web development learning journey.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    github:
      "https://github.com/Abuki9142/-my-learning-journey/tree/main/01.%20Project%20-%20My%20Dream%20House",
  },
  {
    number: "02",
    name: "Interactive Rating Component",
    description:
      "An interactive rating interface built to practice frontend development.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    github:
      "https://github.com/Abuki9142/-my-learning-journey/tree/main/04.%20Project%20-%20Interactive%20Rating%20Component",
  },
  {
    number: "03",
    name: "To-Do Application",
    description:
      "A task management application created to practice interactive web development.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    github:
      "https://github.com/Abuki9142/-my-learning-journey/tree/main/05.%20Project%20-%20To-Do%20Application",
  },
  {
    number: "04",
    name: "React Card",
    description:
      "A React project developed to practice reusable components and UI design.",
    tech: ["React", "CSS", "JavaScript"],
    status: "Completed",
    github:
      "https://github.com/Abuki9142/-my-learning-journey/tree/main/06.%20Project%20-%20React%20Card",
  },
  {
    number: "05",
    name: "Abuki Portfolio",
    description:
      "A personal portfolio project showcasing my web development skills and learning journey.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    github:
      "https://github.com/Abuki9142/-my-learning-journey/tree/main/02.%20Project%20-%20Abuki%20Portfolio",
  },
  {
    number: "06",
    name: "AI Powered FullStack Application Development",
    description:
      "A collection of learning materials and practical projects focused on full-stack and AI application development.",
    tech: ["Full-Stack", "AI", "JavaScript"],
    status: "Learning",
    github:
      "https://github.com/Abuki9142/-my-learning-journey/tree/main/AI%20Powered%20FullStack%20Application%20Development%20Course",
  },
  {
    number: "07",
    name: "OUR CAMPUS DESK",
    description:
      "A personal learning hub showcasing academic resources, programming notes, hands-on projects, and practical experience in full-stack and AI application development.",
    tech: ["HTML", "CSS"],
    status: "Learning",
    github:
      "https://github.com/Abuki9142/My-Website/tree/main/AI%20Powered%20OUR%20CAMPUSk%20DESK",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          AB<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Education", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}

          <a href="#contact" className="nav-btn" onClick={closeMenu}>
            Let's Talk ↗
          </a>
        </nav>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero section" id="home">
          <div className="hero-content">

            <div className="availability">
              <span className="status-dot"></span>
              Computer Science Student
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Abubeker <span>Getachew.</span>
            </h1>

            <h2>
              Aspiring <span>Frontend Developer</span>
            </h2>

            <p className="hero-description">
              I am a Computer Science student at Wollo University,
              passionate about building modern, beautiful and
              user-friendly web experiences.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary-btn">
                Explore My Work ↗
              </a>

              <a href="#contact" className="btn secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="hero-social">
              <span>MY DEVELOPMENT JOURNEY</span>
              <div className="social-line"></div>
              <span>LEARN • BUILD • GROW</span>
            </div>

          </div>

          {/* PROFILE CARD */}
          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="profile-card">

              <div className="profile-top">
                <span>PORTFOLIO / 2026</span>
                <span>✦</span>
              </div>

              <div className="profile-avatar">
                <img src={profileImg} alt="Abubeker Getachew" />
              </div>

              <h3>Abubeker Getachew</h3>
              <p>Frontend Developer in Progress</p>

              <div className="profile-divider"></div>

              <div className="profile-info">
                <div>
                  <span>UNIVERSITY</span>
                  <strong>Wollo University</strong>
                </div>

                <div>
                  <span>DEPARTMENT</span>
                  <strong>Computer Science</strong>
                </div>

                <div>
                  <span>FOCUS</span>
                  <strong>Web Development</strong>
                </div>
              </div>

              <div className="profile-bottom">
                <span>DESIGNED WITH PURPOSE</span>
                <span>✦ 01</span>
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="section about-section" id="about">

          <div className="section-heading">
            <span className="section-label">01 / ABOUT ME</span>

            <h2>
              Getting to know <span>me.</span>
            </h2>
          </div>

          <div className="about-grid">

            <div className="about-intro">
              <h3>
                I'm a learner, a builder and a future developer.
              </h3>

              <p>
                My name is Abubeker Getachew. I am studying Computer
                Science at Wollo University. I enjoy learning
                programming, exploring web technologies and turning
                ideas into real digital experiences.
              </p>

              <p>
                I believe in continuous learning, problem-solving
                and improving my skills through practical projects.
                My goal is to become a skilled software developer.
              </p>

              <a href="#contact" className="text-link">
                Let's connect <span>↗</span>
              </a>
            </div>

            <div className="about-details">

              <div className="detail-card">
                <span>🎓</span>
                <div>
                  <small>EDUCATION</small>
                  <strong>Wollo University</strong>
                  <p>Computer Science</p>
                </div>
              </div>

              <div className="detail-card">
                <span>💻</span>
                <div>
                  <small>INTEREST</small>
                  <strong>Web Development</strong>
                  <p>Frontend & Modern UI</p>
                </div>
              </div>

              <div className="detail-card">
                <span>🚀</span>
                <div>
                  <small>MY GOAL</small>
                  <strong>Continuous Growth</strong>
                  <p>Learn, practice and build</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section skills-section" id="skills">

          <div className="section-heading">
            <span className="section-label">02 / MY SKILLS</span>

            <h2>
              Technologies I <span>work with.</span>
            </h2>

            <p>
              Technologies I am learning and using in my development journey.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <span className="skill-icon">{skill.icon}</span>
                <h3>{skill.name}</h3>
                <p>{skill.level}</p>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section projects-section" id="projects">

          <div className="section-heading">
            <span className="section-label">03 / MY PROJECTS</span>

            <h2>
              Ideas into <span>reality.</span>
            </h2>

            <p>
              A look at my learning journey and the projects I have developed.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>

                <div className="project-top">
                  <span>{project.number} / PROJECT</span>
                  <span>↗</span>
                </div>

                <div className="project-icon">⌘</div>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-status">
                  {project.status}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub ↗
                </a>

              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="section education-section" id="education">

          <div className="section-heading">
            <span className="section-label">04 / EDUCATION</span>

            <h2>
              My learning <span>journey.</span>
            </h2>
          </div>

          <div className="education-card">

            <div className="education-icon">🎓</div>

            <div>
              <span className="education-tag">
                CURRENT EDUCATION
              </span>

              <h3>Wollo University</h3>
              <p>Computer Science</p>

              <span className="education-description">
                Developing knowledge in programming, software
                development and computer science fundamentals.
              </span>
            </div>

          </div>
        </section>

     
{/* CONTACT SECTION */}
<section className="section contact-section" id="contact">

  <div className="section-heading">
    <span className="section-label">05 / GET IN TOUCH</span>

     <h2>
    Let's <span>Connect</span> & Collaborate.
     </h2>

    <p>
      Available for Frontend Development, Full-Stack Development,
      and AI-powered application projects or collaborative builds.
    </p>
  </div>

  <div className="contact-grid">

    {/* EMAIL */}
    <div className="contact-card">
      <span className="contact-icon">✉️</span>
      <h3>Email</h3>

      <p>abubekergetachew2@gmail.com</p>

      <a href="mailto:abubekergetachew2@gmail.com">
        Send Email ↗
      </a>
    </div>

    {/* PHONE */}
    <div className="contact-card">
      <span className="contact-icon">📞</span>
      <h3>Phone</h3>

      <p>Your preferred public phone number</p>

      <a href="tel:YOUR_PHONE_NUMBER">
        Call Me ↗
      </a>
    </div>

    {/* LINKEDIN */}
    <div className="contact-card">
      <span className="contact-icon">💼</span>
      <h3>LinkedIn</h3>

      <p>Connect professionally</p>

      <a
        href="YOUR_LINKEDIN_URL"
        target="_blank"
        rel="noopener noreferrer"
      >
        View LinkedIn ↗
      </a>
    </div>

    {/* GITHUB */}
    <div className="contact-card">
      <span className="contact-icon">🐙</span>
      <h3>GitHub</h3>

      <p>@Abuki9142</p>

      <a
        href="https://github.com/Abuki9142"
        target="_blank"
        rel="noopener noreferrer"
      >
        View GitHub ↗
      </a>
    </div>

    {/* TELEGRAM */}
    <div className="contact-card">
      <span className="contact-icon">✈️</span>
      <h3>Telegram</h3>

      <p>@abuki9548</p>

      <a
        href="https://t.me/abuki9548"
        target="_blank"
        rel="noopener noreferrer"
      >
        Message on Telegram ↗
      </a>
    </div>
{/* INSTAGRAM */}
<div className="contact-card">
  <span className="contact-icon">📸</span>
  <h3>Instagram</h3>

  <p>@YOUR_INSTAGRAM_USERNAME</p>

  <a
    href="https://www.instagram.com/Uskuplu Ali/"
    target="_blank"
    rel="noopener noreferrer"
  >
    View Instagram ↗
  </a>
</div>
  </div>



  <p className="email-note">
    Let's connect, collaborate and build something meaningful.
  </p>

</section>


      </main>

      {/* FOOTER */}
      <footer className="footer">

        <a href="#home" className="logo">
          AB<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} Abubeker Getachew. Built with React.
        </p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>

      </footer>

    </div>
  );
}

export default App;
