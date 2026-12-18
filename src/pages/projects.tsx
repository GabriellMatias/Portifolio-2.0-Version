import Image from 'next/image'
import { useState } from 'react'
import { PageTitle, ProjectCard, Site } from '@/components/Site'
import { projects } from '@/content/profile'
import gallery from '@/content/gallery.json'

const groups = ['Frontend', 'Backend', 'Mobile'] as const
const filters = ['All', ...groups] as const
type GalleryProject = {
  name: string
  description: string
  group: string
  code: string
  image?: string
  demo?: string
}

function GalleryCard({ project }: { project: GalleryProject }) {
  return <article className="project-card gallery-card">
    <a className="gallery-picture" href={project.code} aria-label={'Source on GitHub: ' + project.name}>
      <Image src={project.image ?? '/project-placeholder.jpg'} alt="" width={720} height={405} loading="lazy" />
      <span className="gallery-cta" aria-hidden="true">Source code ↗</span>
    </a>
    <div className="gallery-copy">
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="actions"><a className="text-link" href={project.code}>GitHub ↗</a>{project.demo && <a className="text-link" href={project.demo}>Live demo ↗</a>}</div>
    </div>
  </article>
}

export default function Projects() {
  const [filter, setFilter] = useState<typeof filters[number]>('All')
  const visibleGroups = filter === 'All' ? groups : groups.filter(group => group === filter)
  const count = gallery.filter(project => visibleGroups.some(group => project.group === group)).length
  return <Site title="Selected projects" description="Gabriel Matias’s public frontend, backend and mobile gallery, professional work and ongoing research.">
    <PageTitle index="01" label="WORK" title="Projects & case studies." text="Start with the engineering problems I’ve worked on, or go straight to the code in my frontend, backend and mobile gallery." />
    <div className="actions gallery-jump"><a className="button secondary" href="#gallery">Jump to the gallery ↓</a></div>
    <section className="content-section" aria-labelledby="featured">
      <p className="eyebrow">01 / FEATURED</p><h2 id="featured">Selected work</h2>
      <div className="project-grid">{projects.slice(0,3).map(project => <ProjectCard key={project.id} project={project} />)}</div>
    </section>
    <section className="content-section" id="gallery" aria-labelledby="gallery-heading">
      <p className="eyebrow">02 / OPEN CODE</p><h2 id="gallery-heading">Project gallery</h2>
      <p className="lead">Explore public projects and coding challenges, from finished demos to practice repositories.</p>
      <div className="filters gallery-filters" role="group" aria-label="Filter project gallery">
        {filters.map(item => <button key={item} type="button" aria-controls="project-grid" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <p className="result-label" role="status">{count} {count === 1 ? 'project' : 'projects'}</p>
      <div id="project-grid">
        {visibleGroups.map(group => <section key={group} className="gallery-group" aria-labelledby={'group-'+group}>
          <h3 id={'group-'+group}>{group}</h3>
          <div className="project-grid">{gallery.filter(project => project.group === group).map(project => <GalleryCard key={project.name} project={project} />)}</div>
        </section>)}
      </div>
    </section>
  </Site>
}
