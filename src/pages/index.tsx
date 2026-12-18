import Image from 'next/image'
import Link from 'next/link'
import { ProjectCard, Site } from '@/components/Site'
import { profile, projects } from '@/content/profile'

export default function Home() {
  return <Site description="Gabriel Matias, Java Tech Lead and backend-focused software engineer in Brasília. Selected work in fintech, public-sector automation and UML evaluation.">
    <section className="hero">
      <div>
        <p className="eyebrow">SOFTWARE ENGINEER / BRASÍLIA, BRAZIL</p>
        <h1>Gabriel <em>Matias.</em></h1>
        <p className="hero-role">Java Tech Lead.</p>
        <p className="lead">I build backend systems for high-volume workloads and automate repetitive work. My focus is Java, Spring Boot, distributed systems and leading teams that ship.</p>
        <div className="actions"><Link className="button primary" href="/projects">See selected work <span aria-hidden="true">↗</span></Link><Link className="button secondary" href="/aboutMe">Experience & education</Link></div>
      </div>
      <figure className="portrait">
        <Image src="/gabriel-matias.jpg" width={512} height={512} loading="eager" fetchPriority="high" alt="Gabriel Matias" />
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
