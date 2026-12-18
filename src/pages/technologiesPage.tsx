import { PageTitle, Site } from '@/components/Site'
import { stack } from '@/content/profile'

export default function Stack() {
  return <Site title="Technical stack" description="Programming languages, tools and platforms Gabriel Matias uses across Java, Python, cloud, data and frontend development.">
    <PageTitle index="03" label="STACK" title="The tools I work with." text="Java and Spring Boot are the core of my backend work. I use Python for automation and React or Angular where the product needs a web interface." />
    <div className="stack-grid content-bottom">{stack.map(group => <section className="project-card" key={group.title}><h2>{group.title}</h2><ul className="tags">{group.items.map(tag => <li key={tag}>{tag}</li>)}</ul></section>)}</div>
  </Site>
}
