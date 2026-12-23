import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness,
  Camera, Check, Code2, Download, ExternalLink, GraduationCap, Mail, Menu, Moon,
  Send, Sparkles, Sun, X,
} from 'lucide-react'
import './App.css'

const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'],
  ['Projects', 'projects'], ['Experience', 'experience'], ['Contact', 'contact'],
]

const skillGroups = [
  { title: 'Programming', number: '01', skills: ['Java', 'Python', 'C', 'C++'] },
  { title: 'Web development', number: '02', skills: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'Database', number: '03', skills: ['MySQL', 'SQL'] },
  { title: 'Tools & workflow', number: '04', skills: ['Git', 'GitHub', 'VS Code'] },
]

const projects = [
  {
    number: '01', name: 'Wanderly', category: 'TRAVEL · PRODUCT DESIGN',
    description: 'A thoughtful trip planner that brings itineraries, saved places, and the little details of a journey into one calm workspace.',
    stack: ['React', 'JavaScript', 'CSS'], tone: 'project-sage', visual: 'wanderly',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=82',
    alt: 'Aerial view of a turquoise lake surrounded by mountains',
  },
  {
    number: '02', name: 'Beyond the Grade', category: 'EDTECH · DATA',
    description: 'A student performance analysis system that turns academic data into clear, actionable insights for students and educators.',
    stack: ['Python', 'MySQL', 'Data analysis'], tone: 'project-clay', visual: 'grade',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=82',
    alt: 'Notebook and pen on a tidy study desk',
  },
  {
    number: '03', name: 'A digital home', category: 'PERSONAL · WEB',
    description: 'This portfolio: an editorial home for sharing what I am learning, what I am building, and where I hope to go next.',
    stack: ['React', 'Vite', 'Lucide'], tone: 'project-lilac', visual: 'portfolio',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=82',
    alt: 'Laptop displaying a code editor on a desk',
  },
]

const timeline = [
  { date: '2022 — 2026', type: 'EDUCATION', title: 'B.Tech in Computer Science & Engineering', place: 'Your College / University', detail: 'Currently pursuing an undergraduate degree. Add your institution, expected graduation date, and relevant coursework.' },
  { date: '2025', type: 'INTERNSHIP', title: 'Software Development Intern', place: 'Organization name · Placeholder', detail: 'Add your internship experience, the team you worked with, and the impact of your contributions.' },
  { date: '2024 — 2025', type: 'LEARNING', title: 'Workshops & technical certifications', place: 'Course / issuing organization', detail: 'A space for verified workshops, courses, certifications, and the skills you gained along the way.' },
]

const certifications = [
  { title: 'Add your certification title', issuer: 'Issuing organization', date: 'Month 2025', mark: '01' },
  { title: 'Add your certification title', issuer: 'Issuing organization', date: 'Month 2024', mark: '02' },
  { title: 'Add your certification title', issuer: 'Issuing organization', date: 'Month 2024', mark: '03' },
]

function SectionLabel({ children, number }) {
  return <div className="section-label"><span>{number}</span><span className="label-rule" /><span>{children}</span></div>
}

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [formSent, setFormSent] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  function handleContactSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(data.get('subject'))
    const body = encodeURIComponent(`From: ${data.get('name')} (${data.get('email')})\n\n${data.get('message')}`)
    setFormSent(true)
    window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`
    event.currentTarget.reset()
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Your Name, home">YN<span className="wordmark-dot">.</span></a>
        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="talk-link" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span className="status-dot" /> HELLO, I’M A DEVELOPER</div>
            <h1>Building digital<br />experiences that<br /><span>make an impact.</span></h1>
            <div className="hero-intro-row">
              <div className="hero-name-block"><h2>Your Name<span>.</span></h2><p>Computer Science & Engineering Student<br />Aspiring Software Developer</p></div>
              <p className="hero-summary">Curious by nature. Builder by choice. I turn ideas into useful digital experiences through code, creativity, and a lot of thoughtful problem-solving.</p>
            </div>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
              <a className="button button-outline" href="/My%20Resume.pdf.pdf" download="My Resume.pdf">Download resume <Download size={16} /></a>
            </div>
            <div className="availability"><span className="availability-pulse" /> Available for internships & opportunities</div>
          </div>
          <div className="hero-art" aria-label="Portrait placeholder">
            <div className="hero-image-frame">
              <img src="/my-photo.jpg.jpg" alt="Your Name, computer science and engineering student" fetchPriority="high" />
              <div className="image-note">A curious mind,<br />always in progress.</div>
            </div>
            <div className="hero-side-note">PORTFOLIO / 2025—26</div>
            <div className="hero-stamp"><Sparkles size={16} /><span>BUILD<br />WITH INTENT</span></div>
            <span className="hero-art-index">01 — 06</span>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="intro-strip"><div className="intro-strip-inner"><span>CODE WITH CURIOSITY</span><span className="strip-star">✳</span><span>DESIGN WITH PURPOSE</span><span className="strip-star">✳</span><span>BUILD FOR PEOPLE</span></div></section>

        <section className="about section-wrap section-space" id="about">
          <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
          <div className="about-grid">
            <div className="about-heading reveal"><h2>A good idea<br />deserves to be<br /><span>built well.</span></h2><div className="about-image-wrap"><img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=82" alt="Hands working on a laptop" loading="lazy" /><span className="image-caption">THINK · MAKE · REFINE</span></div></div>
            <div className="about-copy reveal"><p className="lead-copy">I’m a Computer Science & Engineering student with a deep interest in the way technology can make everyday things better.</p><p>My path so far has been a mix of learning fundamentals and putting them into practice—from programming and problem-solving to exploring how thoughtful software comes together. I enjoy taking a challenge apart, asking better questions, and building a solution that feels simple to use.</p><p>I’m always curious about emerging technologies and new ways to create. My goal is to keep growing as a developer while making useful, human-centered applications that solve real-world problems.</p><a href="#contact" className="text-link">A little more about me <ArrowRight size={16} /></a><div className="about-facts"><div><strong>01</strong><span>Curiosity first</span></div><div><strong>∞</strong><span>Things to learn</span></div><div><strong>100%</strong><span>In it to build</span></div></div></div>
          </div>
        </section>

        <section className="skills section-wrap section-space" id="skills">
          <SectionLabel number="02">MY TECHNICAL ARSENAL</SectionLabel>
          <div className="section-heading-row reveal"><h2>Tools for turning<br /><span>thought into things.</span></h2><p>A growing toolkit, built through coursework, personal projects, and the simple joy of figuring things out.</p></div>
          <div className="skill-grid">{skillGroups.map((group) => <article className="skill-card reveal" key={group.number}><div className="skill-card-top"><span>{group.number}</span><Code2 size={18} /></div><h3>{group.title}</h3><div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>
          <p className="skills-footnote"><span className="status-dot" /> Always learning. Currently exploring better ways to build for the web.</p>
        </section>

        <section className="projects section-wrap section-space" id="projects">
          <SectionLabel number="03">SELECTED WORKS</SectionLabel>
          <div className="section-heading-row project-heading reveal"><h2>Ideas, meet<br /><span>execution.</span></h2><p>A few projects shaped by curiosity and built to make something a little more useful.</p></div>
          <div className="project-grid">{projects.map((project, index) => <article className={`project-card ${project.tone} project-card-${index + 1} reveal`} key={project.number}>
            <a className={`project-visual ${project.visual}`} href="#contact" aria-label={`Discuss ${project.name}`}><img src={project.image} alt={project.alt} loading="lazy" /><span className="project-number">SELECTED PROJECT / {project.number}</span><span className="project-visual-arrow"><ArrowUpRight size={20} /></span>{project.visual === 'portfolio' && <div className="visual-caption">A LITTLE SPACE<br />TO THINK BIG.</div>}</a>
            <div className="project-meta"><span>{project.category}</span><span>{project.number} / 03</span></div>
            <div className="project-info"><div><h3>{project.name}</h3><p>{project.description}</p></div><div className="project-links"><a href="https://github.com/yourusername" target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${project.name}`}><Code2 size={17} /></a><a href="#contact" aria-label={`Live demo for ${project.name}`}><ExternalLink size={17} /></a></div></div>
            <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          </article>)}</div>
          <div className="projects-note"><span>MORE IN THE WORKS</span><span className="note-rule" /><span>GOOD THINGS TAKE ITERATION</span></div>
        </section>

        <section className="experience section-wrap section-space" id="experience">
          <SectionLabel number="04">EXPERIENCE & EDUCATION</SectionLabel>
          <div className="section-heading-row reveal"><h2>Learning by<br /><span>doing.</span></h2><p>A timeline in progress. Replace these prompts with your real education, work, and milestones—no invented highlights, just your story.</p></div>
          <div className="timeline">{timeline.map((item, index) => <article className="timeline-item reveal" key={item.type}><div className="timeline-date">{item.date}</div><div className="timeline-marker">{index === 0 ? <GraduationCap size={17} /> : index === 1 ? <BriefcaseBusiness size={16} /> : <Award size={16} />}</div><div className="timeline-content"><span className="timeline-type">{item.type}</span><h3>{item.title}</h3><h4>{item.place}</h4><p>{item.detail}</p></div><span className="timeline-count">0{index + 1}</span></article>)}</div>
        </section>

        <section className="certifications section-wrap section-space">
          <SectionLabel number="05">CERTIFICATIONS</SectionLabel>
          <div className="cert-heading reveal"><h2>Proof of<br /><span>progress.</span></h2><p>Every new skill starts with a first step. Add verified certifications here as you earn them.</p></div>
          <div className="cert-list">{certifications.map((cert) => <article className="cert-row reveal" key={cert.mark}><span className="cert-number">{cert.mark}</span><div className="cert-main"><h3>{cert.title}</h3><p>{cert.issuer} <span>·</span> {cert.date}</p></div><a href="#contact" aria-label={`View ${cert.title} certificate`} className="cert-link">View certificate <ArrowUpRight size={15} /></a></article>)}</div>
        </section>

        <section className="contact section-wrap section-space" id="contact">
          <SectionLabel number="06">LET’S MAKE SOMETHING MATTER</SectionLabel>
          <div className="contact-grid"><div className="contact-copy reveal"><div className="eyebrow"><span className="status-dot" /> OPEN TO GOOD CONVERSATIONS</div><h2>Have an idea?<br />Let’s build<br /><span>something great.</span></h2><p>Have an opportunity, a project idea, or just want to talk about technology? My inbox is open.</p><a className="contact-email" href="mailto:hello@example.com">hello@example.com <ArrowUpRight size={17} /></a><div className="social-links"><a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer"><BriefcaseBusiness size={17} /> LinkedIn <ArrowUpRight size={13} /></a><a href="https://github.com/yourusername" target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub <ArrowUpRight size={13} /></a><a href="https://instagram.com/yourusername" target="_blank" rel="noreferrer"><Camera size={17} /> Instagram <ArrowUpRight size={13} /></a></div></div>
            <form className="contact-form reveal" onSubmit={handleContactSubmit}><div className="form-row"><label>Your name<input name="name" type="text" placeholder="Name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label></div><label>Subject<input name="subject" type="text" placeholder="What’s on your mind?" required /></label><label>Your message<textarea name="message" placeholder="Tell me a little about it..." rows="4" required /></label><button className="button button-dark form-submit" type="submit">{formSent ? 'Opening your email app' : 'Send a message'} {formSent ? <Check size={17} /> : <Send size={16} />}</button><p className="form-note"><Mail size={14} /> This opens your email app with your message ready to send.</p></form>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-top"><a className="wordmark footer-mark" href="#home">YN<span className="wordmark-dot">.</span></a><p>Building thoughtfully.<br />Learning constantly.</p><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={15} /></a></div><div className="footer-bottom"><span>© 2025 YOUR NAME. MADE WITH CURIOSITY.</span><div>{navigation.slice(0, 4).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div><span className="footer-location">DESIGNED TO KEEP GROWING <span>✳</span></span></div></footer>
    </div>
  )
}

export default App
