import { PageTitle, Site } from '@/components/Site'
import { ResumeLink } from '@/components/ResumeLink'
import { education, experience, profile } from '@/content/profile'

export default function About() {
  return <Site title="About" description="Gabriel Matias’s experience, education and technical leadership in public-sector and financial software.">
    <PageTitle index="02" label="ABOUT" title="From building SaaS to leading teams." text="I started building software in 2019. Today I lead Java delivery in financial services and web systems at Brazil’s Office of the Attorney General (AGU)." />
    <div className="about-grid content-bottom">
      <section aria-labelledby="experience"><h2 id="experience">Experience</h2>
        <ol className="timeline">{experience.map(entry => <li key={entry.company + entry.role}><p className="eyebrow">{entry.time}</p><h3>{entry.role}</h3><p className="outcome">{entry.company}</p><p>{entry.description}</p></li>)}</ol>
      </section>
      <section aria-labelledby="education"><h2 id="education">Education & training</h2>
        <ul className="education">{education.map(entry => <li key={entry.title}><h3>{entry.title}</h3>{entry.school && <p>{entry.school}</p>}<p className="note">{entry.status}</p></li>)}</ul>
        <div className="actions"><ResumeLink /><a className="text-link" href={profile.linkedin}>Connect on LinkedIn ↗</a></div>
      </section>
    </div>
  </Site>
}
