import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState, type ReactNode } from 'react'
import { ResumeLink } from '@/components/ResumeLink'
import { profile, projects } from '@/content/profile'

const nav = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Work' },
  { path: '/aboutMe', label: 'About' },
  { path: '/technologiesPage', label: 'Stack' },
  { path: '/contact', label: 'Contact' },
]

function ThemeSwitch() {
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null)
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const read = () => {
      const stored = document.documentElement.dataset.theme
      setTheme(stored === 'light' || stored === 'dark' ? stored : query.matches ? 'dark' : 'light')
    }
    read()
    query.addEventListener('change', read)
    return () => query.removeEventListener('change', read)
  }, [])
  return (
    <button className="theme-button" type="button" onClick={() => {
      const next = theme === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      setTheme(next)
      try { localStorage.setItem('portfolio-theme', next) } catch {}
    }} aria-label="Dark theme" aria-pressed={theme === 'dark'}>
      <span aria-hidden="true">◐</span><span>{theme === 'dark' ? 'Dark' : theme === 'light' ? 'Light' : 'Theme'}</span>
    </button>
  )
}

export function Site({ children, title, description }: { children: ReactNode, title?: string, description: string }) {
  const { pathname } = useRouter()
  const pageTitle = title ? title + ' | Gabriel Matias' : 'Gabriel Matias | Java Tech Lead'
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link className="brand" href="/" aria-label="Gabriel Matias, home"><span className="monogram" aria-hidden="true">&lt;/&gt;</span><span>Gabriel Matias</span></Link>
          <nav aria-label="Main navigation">{nav.map(({path, label}) => <Link key={path} href={path} aria-current={pathname === path ? 'page' : undefined}>{label}</Link>)}</nav>
          <ThemeSwitch />
        </div>
      </header>
      <main id="main" className="wrap">{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p><strong>Gabriel Matias</strong><br />Software engineer · Brasília, Brazil</p>
          <div className="footer-links"><a href={profile.github}>GitHub ↗</a><a href={profile.linkedin}>LinkedIn ↗</a><ResumeLink /></div>
        </div>
      </footer>
    </>
  )
}

export function PageTitle({ index, label, title, text }: { index: string, label: string, title: string, text: string }) {
  return <header className="page-intro"><p className="eyebrow">{index} / {label}</p><h1>{title}</h1><p className="lead">{text}</p></header>
}

export function ProjectCard({ project }: { project: typeof projects[number] }) {
  return <article className="project-card" id={project.id}>
    <p className="eyebrow">{project.kind}</p>
    <h3>{project.title}</h3>
    <p className="outcome">{project.outcome}</p>
    <p>{project.description}</p>
    <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    {'code' in project ? <a className="text-link" href={project.code} aria-label={'Source on GitHub: '+project.title}>Source on GitHub ↗</a> : <p className="note">{project.foot}</p>}
  </article>
}
