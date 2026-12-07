import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Github, Linkedin, Mail, Download, ExternalLink, Menu, X, ChevronDown } from "lucide-react";
import "./styles.css";
import "./contact.css";

const github = "https://github.com/elGuapoTheMainCharacter";
const linkedin = "https://www.linkedin.com/in/ziponkefe";
const cv = "/Siposenkosi_Zipo_Nkefe_Curriculum_Vitae (1).pdf";

// Logos come from Devicon (free, open-source tech icons). null = no logo, text only.
const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
const logo = (path) => (path ? DI + path : null);

const skills = [
  ["Frontend", [["React", "react/react-original.svg"], ["JavaScript", "javascript/javascript-original.svg"], ["HTML5", "html5/html5-original.svg"], ["CSS3", "css3/css3-original.svg"], ["Vite", "vitejs/vitejs-original.svg"]]],
  ["Backend", [["C#", "csharp/csharp-original.svg"], ["ASP.NET Core", "dotnetcore/dotnetcore-original.svg"], ["Java", "java/java-original.svg"], ["Python", "python/python-original.svg"], ["PHP", "php/php-original.svg"], ["EF Core", null], ["REST APIs", null]]],
  ["Databases", [["PostgreSQL", "postgresql/postgresql-original.svg"], ["MySQL", "mysql/mysql-original.svg"], ["SQLite", "sqlite/sqlite-original.svg"]]],
  ["Cloud & tools", [["Docker", "docker/docker-original.svg"], ["Git", "git/git-original.svg"], ["GitHub", "github/github-original.svg"], ["Vercel", "vercel/vercel-original.svg"], ["Render", null], ["Linux", "linux/linux-original.svg"], ["WordPress", "wordpress/wordpress-plain.svg"]]]
];
const darkLogos = ["GitHub", "Vercel", "WordPress"]; // black logos, brightened on the dark background

// image: put a screenshot in public/projects/. If the file is missing, a plain panel shows instead.
const projects = [
  { title: "CareerFlow", category: "Full-Stack", featured: true, image: "/projects/careerflow.png",
    description: "An applicant tracking and job platform: companies post and manage jobs, candidates apply and upload CVs, and recruiters track each application through its stages. Includes authentication and role-based access.",
    tech: ["React", "ASP.NET Core", "EF Core", "PostgreSQL", "Docker", "Vercel", "Render"],
    live: "https://career-flow-theta-six.vercel.app/", code: "https://github.com/elGuapoTheMainCharacter/CareerFlow" },
  { title: "GameStore", category: "Full-Stack", featured: true, image: "/projects/gamestore.png",
    description: "A game store with a REST API, full CRUD, DTOs and PostgreSQL persistence, containerised with Docker and deployed to the cloud.",
    tech: ["React", "ASP.NET Core", "EF Core", "PostgreSQL", "Docker", "Vercel"],
    live: "https://game-store-full-stack-bwbe.vercel.app/", code: "https://github.com/elGuapoTheMainCharacter/GameStore-FullStack" },
  { title: "Movie Den", category: "Frontend", image: "/projects/movieden.png",
    description: "Movie discovery app using the TMDB API, with search, reusable components and a responsive layout.",
    tech: ["React", "JavaScript", "TMDB API", "CSS", "GitHub Pages"],
    live: "https://elguapothemaincharacter.github.io/MovieDen/", code: "https://github.com/elGuapoTheMainCharacter/MovieDen" },
  { title: "Egg Programming Language", category: "Frontend", image: "/projects/egg.png",
    description: "A small programming language with a CLI and browser UI, supporting arithmetic, conditionals, loops and functions.",
    tech: ["JavaScript", "Node.js CLI", "Parsing", "GitHub Pages"],
    live: "https://elguapothemaincharacter.github.io/Egg-The-Programming-Language-UI/", code: "https://github.com/elGuapoTheMainCharacter/Egg-The-Programming-Languages-CLI" },
  { title: "Home Services", category: "Frontend", image: "/projects/homeservices.png",
    description: "A service marketplace concept connecting customers with local providers, being extended into a full-stack version.",
    tech: ["JavaScript", "HTML", "CSS", "GitHub Pages"],
    live: "https://elguapothemaincharacter.github.io/home-services/", code: "https://github.com/elGuapoTheMainCharacter/home-services" },
  { title: "Finance Tracker", category: "Frontend", image: "/projects/finance.png",
    description: "Records income and expenses with simple charts, designed for quick everyday use.",
    tech: ["JavaScript", "HTML", "CSS", "GitHub Pages"],
    live: "https://elguapothemaincharacter.github.io/finance-tracker/", code: "https://github.com/elGuapoTheMainCharacter/finance-tracker" },
  { title: "Tic Tac Toe", category: "Frontend", image: "/projects/tictactoe.png",
    description: "Browser game with several AI difficulty levels and a two-player mode.",
    tech: ["JavaScript", "HTML", "CSS", "GitHub Pages"],
    live: "https://elguapothemaincharacter.github.io/Tik-Tak-Toe-Js/", code: "https://github.com/elGuapoTheMainCharacter/Tik-Tak-Toe-Js" },
  { title: "Weather App", category: "Frontend", image: "/projects/weather.png",
    description: "Shows current weather for any city using an external weather API.",
    tech: ["JavaScript", "Weather API", "HTML", "CSS"], code: "https://github.com/elGuapoTheMainCharacter/weather-app" },
  { title: "Beautiful Clock", category: "Frontend", image: "/projects/clock.png",
    description: "An animated digital clock with real-time updates.",
    tech: ["JavaScript", "HTML", "CSS"], code: "https://github.com/elGuapoTheMainCharacter/beautiful-clock" },
  { title: "Java Mini Projects", category: "Java & C#", image: "/projects/java.png",
    description: "Foundational Java programs covering game logic, input handling, loops and problem solving.",
    tech: ["Java", "OOP", "Algorithms"], code: "https://github.com/elGuapoTheMainCharacter/Tic-tac-toe" },
  { title: "Day of the Year Calculator", category: "Java & C#", image: "/projects/daynumber.png",
    description: "Calculates the day number within a year from a given date.",
    tech: ["C#", ".NET"], code: "https://github.com/elGuapoTheMainCharacter/day-number" }
];

const categories = ["All", "Full-Stack", "Frontend", "Java & C#"];
const INITIAL = 6;

function App() {
  const [open, setOpen] = React.useState(false);
  const [filter, setFilter] = React.useState("All");
  const [showAll, setShowAll] = React.useState(false);
  const [contactOpen, setContactOpen] = React.useState(false);
  const [formStatus, setFormStatus] = React.useState("idle");

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setFormStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/mkjovnve", {
        method: "POST", body: new FormData(form), headers: { Accept: "application/json" }
      });
      if (response.ok) { form.reset(); setFormStatus("success"); } else setFormStatus("error");
    } catch { setFormStatus("error"); }
  };

  const showContactForm = () => { setFormStatus("idle"); setContactOpen(true); };
  const closeMenu = () => setOpen(false);

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const visible = showAll ? filtered : filtered.slice(0, INITIAL);

  return (
    <div className="site">
      <header className="nav">
        <a className="brand" href="#home" onClick={closeMenu}>ZN<span>.</span></a>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cv" href={cv} download>Download CV <Download size={16} /></a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section">
          <div>
            <h1>Full-stack developer building reliable web applications.</h1>
            <p className="hero-text">
              I’m <strong>Zipo Siposenkosi Nkefe</strong>. I build complete applications, from the
              interface to the API, database and deployment. My recent projects use React and
              ASP.NET Core, and I’m ready to work in whatever stack a team uses, whether that’s
              Java and Spring Boot, Python or something else.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View projects <ArrowUpRight size={18} /></a>
              <a className="button secondary" href={cv} download><Download size={18} /> Download CV</a>
              <a className="button secondary" href={github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            </div>
            <div className="status"><span></span> Open to internship, junior and graduate roles</div>
          </div>
          <div className="photo-frame">
            <img src="/IMG_7593.jpeg" alt="Zipo Nkefe" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          </div>
        </section>

        <section id="about" className="section split">
          <div className="about-copy">
            <h2>About me</h2>
            <p>
              I learn by building. I enjoy debugging and understanding how systems work behind
              the interface, and I pick up new languages and frameworks quickly.
            </p>
            <p>
              Teaching Information Technology has sharpened how I communicate, mentor and explain
              technical ideas. I also handle ICT support at my school: hardware, networks and
              troubleshooting.
            </p>
            <p className="learning-line">
              <strong>Currently learning:</strong> authentication with JWT and .NET Identity,
              scalable API design, advanced React patterns and database design.
            </p>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <span className="date">Current</span>
              <h3>IT Teacher & ICT Support</h3>
              <p>Teach programming, algorithms and computer systems; maintain school IT infrastructure.</p>
            </div>
            <div className="timeline-item">
              <span className="date">Feb – May 2026</span>
              <h3>Grade 12 Mathematics Tutor</h3>
              <p>Tutored learners in problem solving and mathematical reasoning.</p>
            </div>
            <div className="timeline-item">
              <span className="date">2022 – 2024</span>
              <h3>BSc Computer Science (2 of 3 years), Wits</h3>
              <p>Data structures, algorithms, OOP and software design. Transformation Officer on the Mathematical Sciences Student Council.</p>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skill-rows">
            {skills.map(([group, items]) => (
              <div className="skill-row" key={group}>
                <h3>{group}</h3>
                <div className="chips">
                  {items.map(([name, path]) => (
                    <span className="chip" key={name}>
                      {path && (
                        <img src={logo(path)} alt="" className={darkLogos.includes(name) ? "invert" : ""}
                          onError={(e) => { e.currentTarget.style.display = "none"; }} />
                      )}
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <h2>Projects</h2>
            <div className="filters">
              {categories.map((cat) => (
                <button key={cat} className={filter === cat ? "filter active" : "filter"}
                  onClick={() => { setFilter(cat); setShowAll(false); }}>{cat}</button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {visible.map((p) => (
              <article className={p.featured ? "project featured" : "project"} key={p.title}>
                <div className="thumb">
                  <img src={p.image} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                  <h3>{p.title}</h3>
                </div>
                <div className="project-body">
                  <p>{p.description}</p>
                  <div className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                  <div className="project-links">
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site <ExternalLink size={15} /></a>}
                    <a href={p.code} target="_blank" rel="noreferrer">Source code <Github size={15} /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length > INITIAL && (
            <button className="button secondary show-more" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show fewer projects" : `Show all ${filtered.length} projects`}
            </button>
          )}
        </section>

        <section id="contact" className="section contact">
          <h2>Let’s work together.</h2>
          <p>I’m open to internship, junior, graduate and freelance opportunities, in any stack.</p>
          <div className="contact-actions">
            <button type="button" className="button primary" onClick={showContactForm}><Mail size={18} /> Send a message</button>
            <a className="button secondary" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            <a className="button secondary" href={github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
          </div>
        </section>
      </main>

      {contactOpen && (
        <div className="contact-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setContactOpen(false); }}>
          <section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
            <button type="button" className="contact-modal-close" aria-label="Close contact form" onClick={() => setContactOpen(false)}>
              <X size={22} />
            </button>
            {formStatus === "success" ? (
              <div className="contact-feedback">
                <Mail size={34} />
                <h2 id="contact-modal-title">Message sent.</h2>
                <p>Thank you for reaching out. I’ll get back to you as soon as possible.</p>
                <button type="button" className="button primary" onClick={() => { setContactOpen(false); setFormStatus("idle"); }}>Done</button>
              </div>
            ) : (
              <>
                <h2 id="contact-modal-title">Send a message</h2>
                <p className="contact-modal-intro">Have an opportunity or a question? I usually reply within a day.</p>
                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <label>Your name<input type="text" name="name" autoComplete="name" placeholder="e.g. Jane Smith" required /></label>
                  <label>Your email<input type="email" name="email" autoComplete="email" placeholder="you@company.com" required /></label>
                  <label>Subject<input type="text" name="subject" placeholder="Junior Developer Opportunity" required /></label>
                  <label>Message<textarea name="message" rows="5" maxLength={5000} placeholder="Write your message here..." required /></label>
                  <button type="submit" className="button primary contact-submit" disabled={formStatus === "sending"}>
                    <Mail size={18} /> {formStatus === "sending" ? "Sending..." : "Send message"}
                  </button>
                  {formStatus === "error" && (
                    <p className="contact-error" role="alert">
                      Your message wasn’t sent. Try again, or email isaacnkefe@gmail.com directly.
                    </p>
                  )}
                </form>
              </>
            )}
          </section>
        </div>
      )}

      <footer>
        <span>© {new Date().getFullYear()} Zipo Siposenkosi Nkefe</span>
        <a href="#home">Back to top <ChevronDown size={15} className="rotate" /></a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
