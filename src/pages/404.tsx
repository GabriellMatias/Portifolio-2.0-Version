import Link from 'next/link'
import { PageTitle, Site } from '@/components/Site'

export default function NotFound() {
  return <Site title="Page not found" description="This page could not be found.">
    <PageTitle index="404" label="NOT FOUND" title="Page not found." text="This page may have moved. You can still explore my selected work." />
    <div className="content-bottom"><Link className="button primary" href="/projects">Browse projects ↗</Link></div>
  </Site>
}
