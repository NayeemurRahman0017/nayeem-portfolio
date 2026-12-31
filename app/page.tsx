import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  Facebook,
  Github,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SkillProgress from "@/components/SkillProgress";
import WhatsAppScan from "@/components/WhatsAppScan";
import { projects } from "@/lib/projects";

const skillGroups = [
  {
    title: "Frontend",
    number: "01",
    skills: [
      { name: "HTML & CSS", level: 92 },
      { name: "JavaScript", level: 82 },
      { name: "TypeScript", level: 76 },
      { name: "React / Next.js", level: 80 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    title: "Backend",
    number: "02",
    skills: [
      { name: "Node.js", level: 68 },
      { name: "REST APIs", level: 72 },
      { name: "MongoDB", level: 65 },
    ],
  },
  {
    title: "Tools & workflow",
    number: "03",
    skills: [
      { name: "Git & GitHub", level: 82 },
      { name: "Vercel", level: 80 },
      { name: "Figma", level: 60 },
    ],
  },
];

export default function HomePage() {
  return (
    <main id="top">
      <section className="hero section shell">
        <Reveal className="hero-copy" delay={0.05}>
          <div className="availability">
            <span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES
          </div>
          <p className="hero-kicker">HELLO, I’M</p>
          <h1>
            MD. Nayeem<span className="accent-dot">.</span>
            <br />
            <span className="hero-outline">Web developer</span>
          </h1>
          <p className="hero-description">
            I’m MD. NAYEEMUR RAHMAN BHUIYAN NAYEEM, a B.Sc. in CSE student
            focused on creating thoughtful, user-friendly web experiences.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <Download size={17} /> View résumé
            </a>
            <a className="button button-secondary" href="#projects">
              Explore my work <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-socials">
            <span>FIND ME ON</span>
            <a
              href="https://github.com/NayeemurRahman0017"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.facebook.com/nayem.bhuiyan.1101"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
          </div>
        </Reveal>

        <Reveal className="hero-visual" delay={0.18}>
          <div className="visual-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="profile-frame">
            <div className="profile-top">
              <span>PROFILE / 001</span>
              <span>2026</span>
            </div>
            <div className="profile-avatar">
              <Image
                src="/images/nayeem-portfolio.png"
                alt="MD. Nayeemur Rahman Bhuiyan Nayeem"
                width={360}
                height={360}
                priority
                className="profile-photo"
              />
              <div className="avatar-cross">+</div>
            </div>
            <div className="profile-caption">
              <div>
                <strong>Nayeem</strong>
                <span>Developer & problem solver</span>
              </div>
              <span className="profile-arrow">
                <ArrowUpRight size={19} />
              </span>
            </div>
          </div>
          <div className="floating-card float-code">
            <Code2 size={17} />
            <span>Clean code</span>
            <i />
          </div>
          <div className="floating-card float-stack">
            <Layers3 size={17} />
            <span>Full-stack mindset</span>
          </div>
          <div className="visual-coordinate">
            23° 48&apos; N
            <br />
            90° 25&apos; E
          </div>
          <span className="visual-plus plus-a">+</span>
          <span className="visual-plus plus-b">+</span>
        </Reveal>

        <a className="scroll-cue" href="#about">
          <span className="scroll-line" /> SCROLL TO DISCOVER
        </a>
      </section>

      <section className="intro-strip">
        <div className="shell intro-inner">
          <span>01 / A LITTLE INTRO</span>
          <p>
            Curious mind. <span>Creative builder.</span> Lifelong learner.
          </p>
          <span className="intro-spark">
            <Sparkles size={20} />
          </span>
        </div>
      </section>

      <section id="about" className="section shell about-section">
        <Reveal className="section-heading">
          <span className="eyebrow">01 — ABOUT ME</span>
          <h2>
            More than code.
            <br />
            <span className="muted-heading">A mind for making.</span>
          </h2>
        </Reveal>
        <div className="about-content">
          <div className="about-lead">
            <span className="quote-mark">“</span>
            <p>
              I build digital experiences that are{" "}
              <span>functional, clean, and user-focused.</span>
            </p>
          </div>
          <div className="about-details">
            <p>
              My journey into web development started with curiosity about how
              products and interfaces work. That curiosity grew into a passion
              for creating websites and apps that are both practical and
              visually appealing.
            </p>
            <p>
              I am currently pursuing my B.Sc. Honours in CSE and improving my
              skills through hands-on projects, real-world problem solving, and
              continuous learning. I enjoy building interfaces that are
              responsive, fast, and easy to use.
            </p>
            <p>
              I don’t have formal work experience yet, but I’m actively
              developing my technical skills through personal projects,
              experimentation, and learning from each build.
            </p>
            <div className="about-facts">
              <div>
                <span className="fact-icon">
                  <Code2 size={18} />
                </span>
                <span>
                  <strong>Build with purpose</strong>
                  <small>Useful, accessible experiences</small>
                </span>
              </div>
              <div>
                <span className="fact-icon">
                  <Sparkles size={18} />
                </span>
                <span>
                  <strong>Always learning</strong>
                  <small>Curiosity keeps me moving</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="shell">
          <Reveal className="section-heading">
            <span className="eyebrow">02 — MY TOOLKIT</span>
            <h2>
              Skills & <span className="muted-heading">technologies.</span>
            </h2>
            <p className="section-intro">
              The tools I use to turn ideas into responsive, user-friendly
              digital products.
            </p>
          </Reveal>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <Reveal
                className="skill-card"
                delay={index * 0.08}
                key={group.title}
              >
                <div className="skill-card-head">
                  <span>{group.number}</span>
                  <h3>{group.title}</h3>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <div className="skill-item" key={skill.name}>
                      <div className="skill-label">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="skill-track">
                        <SkillProgress level={skill.level} />
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <p className="skills-note">
            * Skill levels reflect my current learning progress and can be
            updated as I gain more experience.
          </p>
        </div>
      </section>

      <section id="education" className="section shell education-section">
        <Reveal className="section-heading">
          <span className="eyebrow">03 — THE JOURNEY</span>
          <h2>
            Education & <span className="muted-heading">experience.</span>
          </h2>
        </Reveal>
        <div className="timeline-grid">
          <Reveal className="timeline-card">
            <div className="timeline-icon">
              <GraduationCap size={21} />
            </div>
            <div className="timeline-label">EDUCATION</div>
            <h3>B.Sc. Honours in CSE</h3>
            <p className="timeline-place">Student developer · Ongoing</p>
            <span className="timeline-date">Current</span>
            <p className="timeline-description">
              I am pursuing my degree in Computer Science and Engineering while
              strengthening my skills in web development, problem solving, and
              software fundamentals.
            </p>
          </Reveal>
          <Reveal className="timeline-card" delay={0.08}>
            <div className="timeline-icon">
              <BriefcaseBusiness size={21} />
            </div>
            <div className="timeline-label">EXPERIENCE</div>
            <h3>No professional work experience yet</h3>
            <p className="timeline-place">
              Junior developer in progress · Project-based learning
            </p>
            <span className="timeline-date">Currently building</span>
            <p className="timeline-description">
              I am gaining experience through real projects, continuous
              practice, and a focus on clean development, user experience, and
              solving practical problems.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="shell">
          <div className="projects-heading">
            <Reveal className="section-heading">
              <span className="eyebrow">04 — SELECTED WORK</span>
              <h2>
                Things I’ve <span className="muted-heading">built.</span>
              </h2>
              <p className="section-intro">
                A few projects that reflect my learning, creativity, and focus
                on responsive web experiences.
              </p>
            </Reveal>
            <span className="project-count">
              03 PROJECTS <ArrowDown size={15} />
            </span>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                project={project}
                index={index}
                key={project.slug}
              />
            ))}
          </div>
          <div className="projects-footnote">
            <span>HAVE AN IDEA IN MIND?</span>
            <a href="#contact">
              Let’s build something together <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section shell process-section">
        <Reveal className="process-banner">
          <div>
            <span className="eyebrow">HOW I WORK</span>
            <h2>
              Good work starts
              <br />
              with <span>good questions.</span>
            </h2>
          </div>
          <div className="process-steps">
            <div>
              <span>01</span>
              <strong>Understand</strong>
              <p>Learn the goal, people, and problem.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Build</strong>
              <p>Design and develop with care.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Improve</strong>
              <p>Test, learn, and refine the details.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="contact" className="section contact-section">
        <div className="shell">
          <div className="contact-grid">
            <Reveal className="contact-copy">
              <span className="eyebrow">05 — GET IN TOUCH</span>
              <h2>
                Have a good
                <br />
                idea? <span>Let’s talk.</span>
              </h2>
              <p>
                I’m always open to collaboration, learning opportunities, and
                projects that help me grow as a developer. Send me a message
                and let’s connect.
              </p>
              <div className="contact-methods">
                <a href="mailto:nayeembhuiyan0017@gmail.com">
                  <span className="contact-method-icon">
                    <Mail size={18} />
                  </span>
                  <span>
                    <small>EMAIL ME</small>
                    <strong>nayeembhuiyan0017@gmail.com</strong>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <WhatsAppScan />
                <div className="contact-location">
                  <span className="contact-method-icon">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <small>BASED IN</small>
                    <strong>Bangladesh</strong>
                  </span>
                </div>
              </div>
              <div className="contact-socials">
                <span>ELSEWHERE</span>
                <a
                  href="https://github.com/NayeemurRahman0017"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <ExternalLink size={13} />
                </a>
                <a href="/resume.pdf" target="_blank" rel="noreferrer">
                  Resume <ExternalLink size={13} />
                </a>
              </div>
            </Reveal>
            <Reveal className="contact-form-wrap" delay={0.12}>
              <div className="form-heading">
                <span>LET’S MAKE IT HAPPEN</span>
                <span className="form-number">FORM / 001</span>
              </div>
              <ContactForm />
            </Reveal>
          </div>
          <div className="contact-endline">
            <span>
              HAVE A NICE DAY <span className="accent-dot">✳</span>
            </span>
            <span>THANKS FOR STOPPING BY.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
