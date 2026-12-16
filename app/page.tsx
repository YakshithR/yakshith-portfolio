"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import DataCenterSection from "@/components/DataCenterSection";
import MobileNav from "@/components/MobileNav";

const projects = [
  {
    number: "01",
    name: "CloudRegister",
    description: "A serverless registration workflow built with AWS Lambda, API Gateway, S3 and DynamoDB.",
    stack: "AWS · LAMBDA · API GATEWAY · DYNAMODB",
    href: "https://github.com/",
  },
  {
    number: "02",
    name: "Portfolio site CI/CD pipeline through jenkins",
    description: "A Next.js portfolio deployed on AWS EC2 using Docker and Jenkins CI/CD, with GitHub integration for automated builds and deployments.",
    stack: "DOCKER · JENKINS · NODEJS · GITHUB",
    href: "https://github.com/YakshithR/yakshith-portfolio.git",
  },
  {
    number: "03",
    name: "DevSecOps Pipeline",
    description: "A CI/CD workflow using GitHub Actions with SonarQube code analysis and deployment automation.",
    stack: "GITHUB ACTIONS · SONARQUBE · CI/CD",
    href: "https://github.com/",
  },
  {
    number: "04",
    name: "AWS Infrastructure as Code",
    description: "Reusable Terraform infrastructure covering AWS networking and remote state management.",
    stack: "TERRAFORM · AWS · VPC · S3",
    href: "https://github.com/",
  },
];

const skills = ["AWS", "DOCKER", "KUBERNETES", "TERRAFORM", "LINUX", "PYTHON", "JENKINS", "GITHUB ACTIONS"];

export default function Home() {
  return (
    <main>
      <div className="terminal-shell">
        <header className="topbar">
          <a className="brand" href="#home" aria-label="Yakshith home">
            <span className="window-dots"><i /><i /><i /></span>
            <span>yakshith@portfolio: ~</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#home">[home]</a>
            <a href="#about">[about]</a>
            <a href="#projects">[projects]</a>
            <a href="#contact">[contact]</a>
          </nav>
        </header>

        <section className="hero" id="home">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          >
            <p className="command">$ whoami</p>
            <h1>Yakshith R<span className="cursor">_</span></h1>
            <p className="role">Cloud &amp; DevOps Engineer</p>
            <p className="intro">I build, automate and scale reliable systems on the cloud.</p>
            <div className="hero-actions">
  <a className="terminal-button" href="#projects">
    <span>[ view_projects</span>
    <ArrowUpRight size={15} />
    <span>]</span>
  </a>

  <a className="text-link" href="/resume.pdf" download>
    resume.pdf ↓
  </a>
</div>
          </motion.div>

          <a className="scroll-cue" href="#datacenter" aria-label="Scroll to data centre animation">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={16} />
          </a>
          <div className="availability"><span className="live-dot" /> available for opportunities</div>
          <div className="hero-index">~/portfolio</div>
        </section>
      </div>

      <DataCenterSection />

      <section className="about-section content-section" id="about">
        <div className="section-inner two-column">
          <div>
            <p className="command">02 / about</p>
            <h2>Engineering systems.<br /><em>Solving problems.</em></h2>
          </div>
          <div className="section-copy">
            <p>I’m a Cloud &amp; DevOps engineer focused on infrastructure, automation and deployment workflows.</p>
            <p className="muted">I learn by building practical projects, testing ideas and improving systems through hands-on work.</p>
            <div className="skill-list">
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="projects-section content-section" id="projects">
        <div className="section-inner">
          <p className="command">03 / selected_projects</p>
          <h2>Things I’ve <em>built.</em></h2>
          <div className="project-list">
            {projects.map((project) => (
              <motion.a
                className="project-row"
                href={project.href}
                target="_blank"
                rel="noreferrer"
                key={project.number}
                whileHover={{ x: 7 }}
                transition={{ duration: 0.2 }}
              >
                <span className="project-number">{project.number}</span>
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <small>{project.stack}</small>
                </div>
                <ArrowUpRight className="project-arrow" size={20} />
              </motion.a>
            ))}
          </div>
          <p className="fine-print">Replace the sample repository links with your actual GitHub project URLs.</p>
        </div>
      </section>

      <section className="contact-section content-section" id="contact">
        <div className="section-inner">
          <p className="command">04 / contact</p>
          <h2>Let’s build something<br /><em>reliable.</em></h2>
          <p className="contact-copy">Have an opportunity or an interesting engineering problem? Let’s connect.</p>
          <a className="terminal-button" href="mailto:your-email@example.com">[ initiate_contact <ArrowUpRight size={15} /> ]</a>
          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            <a href="mailto:your-email@example.com"><Mail size={16} /> Email</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>yakshith@portfolio</span>
        <span>built with curiosity &amp; code</span>
        <span>© 2026</span>
      </footer>
      <MobileNav />
    </main>
  );
}
