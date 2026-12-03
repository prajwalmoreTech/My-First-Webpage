
import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <section id="home" className="hero">
        <div className="hero-content">
          <p className="tagline">HELLO, WELCOME TO MY PORTFOLIO</p>
          <h1>I'm <span>Prajwal More</span></h1>
          <h2>Frontend Developer</h2>
          <p className="intro">
            I create responsive, modern and user-friendly web
            applications using React.js, JavaScript, HTML and CSS.
            I love learning new technologies and building creative
            digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">View Projects</a>
            <a href="/resume.pdf" download className="btn outline">
              Download Resume
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/prajwalmore1118-gif" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/prajwal-more-381270290" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About <span>Me</span></h2>
        <p>
          I am a passionate Frontend Developer with hands-on
          experience in React.js, JavaScript, HTML, CSS,
          Tailwind CSS and Next.js. I enjoy creating responsive
          websites and reusable UI components. I am currently
          pursuing an M.Sc. in Computer Science and looking for
          opportunities to grow as a Frontend Developer.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>My <span>Skills</span></h2>
        <div className="skills-grid">
          {['HTML', 'CSS', 'JavaScript', 'React.js',
            'Next.js', 'Tailwind CSS', 'Java',
            'Spring Boot', 'MySQL', 'REST APIs',
            'Git', 'GitHub', 'Postman'].map(skill => (
              <div className="skill-card" key={skill}>{skill}</div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2>My <span>Projects</span></h2>
        <div className="project-grid">

          <div className="project-card">
            <h3>E-Commerce Web Application</h3>
            <p>
              Developed a responsive e-commerce platform using
              React.js and Bootstrap. Implemented reusable
              components, product listing, filtering and cart
              functionality.
            </p>
            <p className="tech">React.js | Bootstrap | JavaScript</p>
          </div>

          <div className="project-card">
            <h3>Dharashiv Agro</h3>
            <p>
              Developed a responsive agriculture website using
              Next.js and TypeScript. Created reusable UI
              components and optimized layouts for different
              devices.
            </p>
            <p className="tech">Next.js | TypeScript | Tailwind CSS</p>
          </div>

        </div>
      </section>

      <section id="education" className="section">
        <h2>Education & <span>Training</span></h2>

        <div className="education-card">
          <h3>M.Sc. Computer Science</h3>
          <p>Bill Gates Institute of Computer Science and Management</p>
          <p>2025 – 2027 | Pursuing</p>
        </div>

        <div className="education-card">
          <h3>B.Sc. Computer Science</h3>
          <p>Bill Gates Institute of Computer Science and Management</p>
          <p>2022 – 2025 | 78.4%</p>
        </div>

        <div className="education-card">
          <h3>Java Full Stack Development Training</h3>
          <p>Seven Mentor, Pune | 8 Months</p>
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Contact <span>Me</span></h2>
        <p>Let's connect and create something amazing together!</p>
        <p>Email: prajwalmore1118@gmail.com</p>
        <p>Phone: 8080051830</p>
        <a href="mailto:prajwalmore1118@gmail.com" className="btn">
          Send Email
        </a>
      </section>

      <footer>
        <p>© 2026 Prajwal More. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
