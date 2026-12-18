import { useState } from 'react'
import { PageTitle, ProjectCard, Site } from '@/components/Site'
import { projects } from '@/content/profile'

const filters = ['All', 'Backend', 'Automation', 'Research', 'Frontend'] as const

export default function Projects() {
  const [filter, setFilter] = useState<typeof filters[number]>('All')
  const results = filter === 'All' ? projects : projects.filter(project => project.category === filter)
  return <Site title="Selected projects" description="Public code and case studies by Gabriel Matias, including backend, automation, frontend and research projects.">
    <PageTitle index="01" label="WORK" title="Selected projects." text="A mix of professional case studies, public code and ongoing research. The labels show what you can inspect or run yourself." />
    <div className="filters" role="group" aria-label="Filter projects">
      {filters.map(item => <button key={item} type="button" aria-controls="project-grid" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
    </div>
    <p className="result-label" role="status">{results.length} {results.length === 1 ? 'project' : 'projects'}</p>
    <div className="project-grid content-bottom" id="project-grid">{results.map(project => <ProjectCard key={project.id} project={project} />)}</div>
  </Site>
}
