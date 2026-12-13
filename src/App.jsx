import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Code2, Mail, Phone,
  Menu, X, ExternalLink, Terminal, GraduationCap, Cpu, Database,
  Globe, BriefcaseBusiness, Users, Lightbulb, Clock, Brain, Zap,
  BookOpen, FileText, CheckCircle2, Clock3, Send, ChevronRight
} from "lucide-react";

const profile = {
  name: "Shruti Lakhe",
  email: "lakheshruti576@gmail.com",
  phone: "+91 7028093832",
  github: "https://github.com/shrutilakhe23",
  linkedin: "https://www.linkedin.com/in/shrutilakhe/",
  leetcode: "https://leetcode.com/u/lakheshruti013/"
};

const technicalSkills = [
  { title: "Programming", icon: Code2, items: ["Java", "C++", "JavaScript"] },
  { title: "Backend Development", icon: Cpu, items: ["Core Java", "Servlets", "Hibernate", "Spring Boot", "Node.js", "Express.js", ".NET", "REST APIs"] },
  { title: "Frontend Development", icon: Globe, items: ["HTML", "CSS", "React.js", "MERN Stack"] },
  { title: "Databases", icon: Database, items: ["SQL", "MySQL", "MongoDB"] },
  { title: "CS Fundamentals", icon: Brain, items: ["DSA", "OOP", "DBMS", "Operating Systems", "Linux"] },
  { title: "Developer Tools", icon: Terminal, items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Eclipse IDE"] }
];

const personalSkills = [
  ["Leadership", Users], ["Teamwork & Team Building", Users], ["Communication", Mail],
  ["Time Management", Clock], ["Problem-Solving", Lightbulb], ["Adaptability", Zap],
  ["Quick Learning", BookOpen], ["Collaboration", Users], ["Critical Thinking", Brain],
  ["Task Management", CheckCircle2]
];

const learning = [
  { title: "Diploma — Computer Science", place: "Dr. Panjabrao Deshmukh Polytechnic, Amravati", details: ["C and C++", "Programming Fundamentals", "Data Structures", "DBMS", "HTML, CSS and JavaScript", "Computer Fundamentals", "Software Development Basics"] },
  { title: "Bachelor's — Electronics & Telecommunication", place: "Prof. Ram Meghe Institute of Technology & Research", details: ["Data Communication Systems", "Digital and Analog Communication", "Mobile and Wireless Communication", "Optical Fiber Communication", "Digital Electronics", "Microprocessors and Microcontrollers", "8051 and LPC2148", "DSP", "Signals and Systems", "ADC and DAC"] },
  { title: "PG-DAC", place: "CDAC Kharghar · Expected February 2027", details: ["Java, C++, JavaScript", "Core Java, Servlets, Hibernate, Spring Boot", "HTML, CSS, React.js, Node.js, Express.js", "SQL, MySQL, MongoDB", "DSA, OOP, DBMS, Operating Systems", "Git, GitHub, Linux, REST APIs, .NET"] }
];

const extc = [
  { title: "Communication Systems", items: ["Data Communication Systems", "Digital Communication", "Analog Communication", "Mobile Communication", "Wireless Communication", "Optical Fiber Communication", "Satellite Communication"], desc: "Study of how information is transmitted through wired and wireless communication channels." },
  { title: "Electronics Fundamentals", items: ["Analog Electronics", "Digital Electronics", "Electronic Devices and Circuits", "Microprocessors and Microcontrollers", "8051 Microcontroller", "LPC2148 Microcontroller", "ADC and DAC"], desc: "Academic foundations of electronic circuits, digital logic, processors, and embedded control." },
  { title: "Signal Processing", items: ["Digital Signal Processing", "Signals and Systems", "Fourier Transform", "Circular Convolution", "Signal Analysis"], desc: "Understanding, representing, and processing signals using mathematical and computational methods." },
  { title: "Networking & Communication Technologies", items: ["Computer Communication Fundamentals", "Data Transmission", "Communication Protocol Fundamentals", "Wireless Networking Fundamentals", "Cellular Communication Concepts"], desc: "Fundamentals of data exchange, communication protocols, wireless networks, and cellular systems." }
];

const projects = [
  {
    title: "Nexora — AI-Powered Job Portal",
    status: "Completed",
    description: "A MERN-stack job portal designed to connect job seekers and employers through a recruitment management platform.",
    stack: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "JavaScript", "JWT", "REST APIs"],
    link: "https://github.com/shrutilakhe23/Nexora-Job-Portal",
    features: ["Recruitment-focused job portal", "Job seeker and employer workflows", "JWT authentication and REST API integration"]
  },
  {
    title: "SportSquad",
    status: "Pending / In Progress",
    description: "A sports-related application currently under development. More details will be added as implementation progresses.",
    stack: [],
    link: "",
    features: ["Project in progress"]
  },
  {
    title: "Developer Space — Personal Portfolio",
    status: "Completed",
    description: "An interactive portfolio bringing together my education, technical and personal skills, learning journey, engineering fundamentals, projects, coding profiles, resume, and contact information.",
    stack: ["React.js", "Vite", "JavaScript", "HTML5", "CSS3", "Framer Motion", "Lucide React"],
    link: "",
    features: ["Technical and personal skills", "Learning journey and EXTC fundamentals", "Projects, education, coursework, GitHub and LeetCode profiles", "CV and contact sections"]
  }
];

const navItems = ["Home", "About", "Technical Skills", "Personal Skills", "Projects", "Education", "Learning Journey", "Technical Coursework", "EXTC Fundamentals", "Certifications", "Achievements", "My Resume", "Contact"];
const coursework = [
  ["Programming", "Core Java", "C++", "JavaScript", "Object-Oriented Programming", "MERN Stack"],
  ["Java & Backend", "Servlets", "Hibernate", "Spring Boot", "REST APIs", ".NET"],
  ["Computer Science", "Data Structures and Algorithms", "DBMS", "Operating Systems", "Linux", "Software Development Fundamentals"],
  ["Databases", "SQL", "MySQL", "MongoDB"]
];

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title"><div className="section-heading-line"><span className="eyebrow">{eyebrow}</span></div><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
function Status({ value }) {
  const done = value === "Completed";
  return <span className={`status ${done ? "done" : "progress"}`}>{done ? <CheckCircle2 size={14}/> : <Clock3 size={14}/>} {value}</span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [command, setCommand] = useState("");
  const [terminalLines, setTerminalLines] = useState(["Welcome to Shruti's Developer Space.", "Type help to explore available commands."]);
  const [activeExtc, setActiveExtc] = useState(0);
  const [contact, setContact] = useState({ name: "", email: "", subject: "", message: "" });
  const [formError, setFormError] = useState("");

  const handleCommand = (e) => {
    e.preventDefault();
    const c = command.trim().toLowerCase();
    if (!c) return;
    const answers = {
      help: "Available commands: about, skills, projects, contact, clear",
      about: "I am Shruti Lakhe, an aspiring software developer pursuing PG-DAC at CDAC Kharghar.",
      skills: "Java, C++, JavaScript, React, Spring Boot, Node.js, Express, SQL, MySQL and MongoDB.",
      projects: "Nexora (Completed), SportSquad (Pending / In Progress), Developer Space Portfolio (Completed).",
      contact: `Email: ${profile.email} | GitHub: ${profile.github}`
    };
    setTerminalLines(prev => c === "clear" ? [] : [...prev, `> ${command}`, answers[c] || "Command not found. Type help to see available commands."]);
    setCommand("");
  };

  const submitContact = (e) => {
    e.preventDefault();
    if (contact.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) || !contact.subject.trim() || contact.message.trim().length < 10) {
      setFormError("Please enter a valid name, email, subject, and a message of at least 10 characters.");
      return;
    }
    const body = `Name: ${contact.name}\nEmail: ${contact.email}\n\n${contact.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(contact.subject)}&body=${encodeURIComponent(body)}`;
    setFormError("Your email application should open with your message. This starter does not send messages directly from the website.");
  };

  return (
    <>
      <header className="header">
        <a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SHRUTI<span className="brand-muted">.DEV</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
      </header>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-grid">
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
              <div className="availability"><span/> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
              <p className="hero-kicker">HELLO, WORLD! I'M</p>
              <h1>Shruti <span>Lakhe</span><br/><em>Building Ideas Into Functional Software.</em></h1>
              <p className="hero-copy">Aspiring Software Developer focused on Java, backend technologies, full-stack development, and building practical applications.</p>
              <div className="hero-actions">
                <a className="btn primary" href="#projects">Explore Projects <ArrowUpRight size={17}/></a>
                <a className="btn secondary" href="#my-resume">View Resume <FileText size={17}/></a>
              </div>
              <div className="socials">
                <a href={profile.github} target="_blank" rel="noreferrer"><Github/> GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a>
                <a href={profile.leetcode} target="_blank" rel="noreferrer"><Code2/> LeetCode</a>
              </div>
            </motion.div>
            <div className="terminal-card">
              <div className="terminal-top"><div><i/><i/><i/></div><span>shruti@developer-space:~</span><Terminal size={16}/></div>
              <div className="terminal-body">
                <div className="terminal-welcome">{"{ developer: 'Shruti Lakhe', status: 'learning + building' }"}</div>
                {terminalLines.map((line,i)=><p key={i} className={line.startsWith(">")?"terminal-command":""}>{line}</p>)}
                <form onSubmit={handleCommand} className="terminal-input"><span>❯</span><input value={command} onChange={e=>setCommand(e.target.value)} placeholder="type a command..." aria-label="Terminal command"/></form>
              </div>
            </div>
          </div>
          <a href="#about" className="scroll-cue">SCROLL TO EXPLORE <ArrowDown size={15}/></a>
        </section>

        <section id="about" className="section-wrap">
          <SectionTitle eyebrow="WHO I AM" title="About Me" text="A little about my background, interests, and the direction I'm growing in."/>
          <div className="about-grid">
            <div className="about-copy"><p className="large-copy">I enjoy turning concepts into <span>working software</span> and continuously expanding my technical foundation.</p><p>I am a fresher pursuing a Post Graduate Diploma in Advanced Computing (PG-DAC) at CDAC Kharghar. My academic journey includes a Diploma in Computer Science and a Bachelor's degree in Electronics and Telecommunication Engineering.</p><p>I'm especially interested in Java development, backend engineering, full-stack technologies, data structures, and problem-solving. I learn by building projects and practicing concepts.</p></div>
            <div className="objective-card"><div className="card-icon"><BriefcaseBusiness/></div><span className="eyebrow">CAREER OBJECTIVE</span><p>To begin my career in software development, apply my technical knowledge to real-world problems, learn from experienced teams, and grow as a dependable developer.</p><div className="objective-foot">PG-DAC · CDAC KHARGHAR <span>2027</span></div></div>
          </div>
        </section>

        <section id="technical-skills" className="section-wrap">
          <SectionTitle eyebrow="WHAT I WORK WITH" title="Technical Skills" text="Technologies and tools I have studied and used in my projects."/>
          <div className="skill-grid">{technicalSkills.map(({title,icon:Icon,items})=><article className="skill-card" key={title}><div className="skill-card-head"><Icon/><h3>{title}</h3></div><div className="tags">{items.map(x=><span key={x}>{x}</span>)}</div></article>)}</div>
        </section>

        <section id="personal-skills" className="section-wrap">
          <SectionTitle eyebrow="HOW I WORK" title="Personal Skills" text="The habits and people skills I bring to learning and collaborative work."/>
          <div className="personal-grid">{personalSkills.map(([name,Icon])=><div className="personal-card" key={name}><Icon/><span>{name}</span></div>)}</div>
        </section>

        <section id="projects" className="section-wrap">
          <SectionTitle eyebrow="WHAT I'VE BUILT" title="Featured Projects" text="A selection of my development work and personal portfolio."/>
          <div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.title}><div className="project-visual"><span>FEATURED PROJECT</span><div className="project-symbol">{i===0?"N":i===1?"S":"DS"}</div><Status value={p.status}/></div><div className="project-info"><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul><div className="project-links">{p.link ? <a href={p.link} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={15}/></a> : <span className="muted">Repository link to be added</span>}</div></div></article>)}</div>
          <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub — Projects & Hands-on Practice <ArrowUpRight size={16}/></a>
        </section>

        <section id="education" className="section-wrap">
          <SectionTitle eyebrow="ACADEMIC BACKGROUND" title="Education"/>
          <div className="education-list">
            <article><GraduationCap/><div><h3>Post Graduate Diploma in Advanced Computing (PG-DAC)</h3><p>CDAC Kharghar</p><span>Study period: 2026–2027 · Expected completion: February 2027</span></div><b>2026–2027</b></article>
            <article><GraduationCap/><div><h3>Bachelor's — Electronics and Telecommunication Engineering</h3><p>Prof. Ram Meghe Institute of Technology & Research</p><span>Study period: 2023–2026</span></div><b>2023–2026</b></article>
            <article><GraduationCap/><div><h3>Diploma — Computer Science</h3><p>Dr. Panjabrao Deshmukh Polytechnic, Amravati</p><span>Study period: 2020–2023</span></div><b>2020–2023</b></article>
          </div>
        </section>

        <section id="learning-journey" className="section-wrap">
          <SectionTitle eyebrow="HOW I GOT HERE" title="My Technical Learning Journey" text="Three stages that shaped my understanding of computing, engineering, and software development."/>
          <div className="journey-list">{learning.map((stage,i)=><article className="journey-card" key={stage.title}><div className="journey-marker"><GraduationCap size={22}/></div><div><h3>{stage.title}</h3><p className="muted">{stage.place}</p><div className="tags">{stage.details.map(d=><span key={d}>{d}</span>)}</div></div></article>)}</div>
        </section>

        <section id="technical-coursework" className="section-wrap">
          <SectionTitle eyebrow="SUBJECTS & PRACTICE" title="Technical Coursework"/>
          <div className="course-grid">{coursework.map(([title,...items])=><article className="course-card" key={title}><BookOpen/><h3>{title}</h3><ul>{items.map(x=><li key={x}>{x}</li>)}</ul></article>)}</div>
        </section>

        <section id="extc-fundamentals" className="section-wrap">
          <SectionTitle eyebrow="ENGINEERING FOUNDATION" title="Electronics & Telecommunication Fundamentals" text="Academic subjects that connect communication, computing, electronics, and signal processing."/>
          <div className="extc-layout"><div className="extc-tabs">{extc.map((x,i)=><button key={x.title} className={activeExtc===i?"active":""} onClick={()=>setActiveExtc(i)}>{x.title}<ChevronRight size={17}/></button>)}</div><article className="extc-content"><span className="eyebrow">ENGINEERING FUNDAMENTALS</span><h3>{extc[activeExtc].title}</h3><p>{extc[activeExtc].desc}</p><div className="tags">{extc[activeExtc].items.map(x=><span key={x}>{x}</span>)}</div></article></div>
          <p className="note">My EXTC background complements software learning through communication systems, networking, digital electronics, microcontrollers, and computational problem-solving. These are academic foundations, not claims of professional specialization.</p>
        </section>

        <section id="certifications" className="section-wrap compact-section">
          <SectionTitle eyebrow="CONTINUOUS LEARNING" title="Certifications"/>
          <div className="empty-state"><div className="empty-icon"><FileText/></div><h3>Certifications Coming Soon</h3><p>Verified certifications will be added here as I complete them.</p></div>
        </section>

        <section id="achievements" className="section-wrap compact-section">
          <SectionTitle eyebrow="MILESTONES" title="Achievements"/>
          <div className="empty-state"><div className="empty-icon"><CheckCircle2/></div><h3>More Milestones Coming Soon</h3><p>This section will feature confirmed achievements and milestones.</p></div>
        </section>

        <section id="my-resume" className="section-wrap">
          <SectionTitle eyebrow="MY RESUME" title="My Resume" text="A downloadable resume will be available here once the final PDF is added."/>
          <div className="cv-card"><FileText size={34}/><div><h3>Resume PDF not added yet</h3><p>Add your actual file at <code>public/resume/Shruti-Lakhe-Resume.pdf</code> to enable the preview and download.</p></div><span className="status progress">PDF placeholder</span></div>
        </section>

        <section id="contact" className="section-wrap">
          <SectionTitle eyebrow="CONTACT" title="Get In Touch" text="Have an opportunity, project idea, or just want to connect? Feel free to reach out."/>
          <div className="contact-grid"><div className="contact-details"><a href={`mailto:${profile.email}`}><Mail/><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight/></a><a href={`tel:+917028093832`}><Phone/><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><span><small>LINKEDIN</small>Connect with me</span><ArrowUpRight/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github/><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight/></a><a href={profile.leetcode} target="_blank" rel="noreferrer"><Code2/><span><small>LEETCODE</small>View coding profile</span><ArrowUpRight/></a></div>
            <form className="contact-form" onSubmit={submitContact}><div className="form-row"><label>Full Name<input value={contact.name} onChange={e=>setContact({...contact,name:e.target.value})} required minLength={2} placeholder="Your name"/></label><label>Email Address<input type="email" value={contact.email} onChange={e=>setContact({...contact,email:e.target.value})} required placeholder="you@example.com"/></label></div><label>Subject<input value={contact.subject} onChange={e=>setContact({...contact,subject:e.target.value})} required placeholder="What is this about?"/></label><label>Message<textarea value={contact.message} onChange={e=>setContact({...contact,message:e.target.value})} required minLength={10} rows={5} placeholder="Write your message..."/></label><button className="btn primary" type="submit">Open Email App <Send size={16}/></button>{formError && <p className="form-note">{formError}</p>}<p className="form-note">This starter uses your email application as a fallback. Direct website submission needs an email service or backend.</p></form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SHRUTI<span className="brand-muted">.DEV</span></span></a>
          <p>Software developer portfolio · Shruti Lakhe</p>
        </div>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Shruti Lakhe</span>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}