import Image from 'next/image'
import Link from 'next/link'
import { ProjectCard, Site } from '@/components/Site'
import { ResumeLink } from '@/components/ResumeLink'
import { profile, projects } from '@/content/profile'

export default function Home() {
  return <Site description="Gabriel Matias, Java Tech Lead and backend-focused software engineer in Brasília. Selected work in fintech, public-sector automation and UML evaluation.">
    <section className="hero">
      <div>
        <p className="eyebrow">SOFTWARE ENGINEER / BRASÍLIA, BRAZIL</p>
        <h1>Gabriel <em>Matias.</em></h1>
        <p className="hero-role">Java Tech Lead.</p>
        <p className="typing-line hero-enter"><span aria-hidden="true">$</span> Java · Spring Boot · Distributed systems</p>
        <p className="lead">I build backend systems for high-volume workloads and automate repetitive work. My focus is Java, Spring Boot, distributed systems and leading teams that ship.</p>
        <div className="actions"><Link className="button primary" href="/projects">See selected work <span aria-hidden="true">↗</span></Link><ResumeLink /></div>
      </div>
      <figure className="hero-visual">
        <div className="legacy-frame"><picture><source media="(prefers-reduced-motion: no-preference)" srcSet="/legacy-hero.webp" type="image/webp" /><Image src="/legacy-hero.jpg" width={720} height={490} loading="eager" fetchPriority="high" alt="" /></picture></div>
        <Image className="hero-avatar" src="/gabriel-matias.jpg" width={136} height={136} loading="eager" alt="Gabriel Matias" />
        <figcaption><span>Current focus</span><strong>Backend & technical leadership</strong></figcaption>
      </figure>
    </section>
    <section className="content-section" aria-labelledby="highlights">
      <p className="eyebrow">01 / CAREER IN NUMBERS</p><h2 id="highlights">Work that moves the needle.</h2>
      <div className="metric-grid">
        <div><strong>Millions</strong><span>records in an optimized financial workload</span></div>
        <div><strong>Thousands</strong><span>weekly cases distributed with a Python tool</span></div>
        <div><strong>7+</strong><span>colleagues on the team I lead at AGU</span></div>
      </div>
    </section>
    <section className="content-section" aria-labelledby="selected">
      <p className="eyebrow">02 / CASE STUDIES</p><h2 id="selected">Selected work.</h2>
      <div className="project-grid">{projects.slice(0,3).map(project => <ProjectCard key={project.id} project={project} />)}</div>
      <div className="actions"><Link className="text-link" href="/projects">Explore all projects ↗</Link><a className="text-link" href={profile.github}>GitHub ↗</a></div>
    </section>
  </Site>
}
