import { PageTitle, Site } from '@/components/Site'
import { ResumeLink } from '@/components/ResumeLink'
import { profile } from '@/content/profile'

export default function Contact() {
  return <Site title="Contact" description="Ways to contact or follow Gabriel Matias for engineering and technical leadership opportunities.">
    <PageTitle index="04" label="CONTACT" title="Let’s talk." text="I’m happy to talk about Java, backend engineering and technical leadership opportunities. LinkedIn or email is the best way to reach me." />
    <div className="actions content-bottom"><a className="button primary" href={profile.linkedin}>LinkedIn ↗</a><a className="button secondary" href={'mailto:' + profile.email}>Send me an email</a><ResumeLink /><a className="text-link" href={profile.github}>Browse GitHub ↗</a></div>
  </Site>
}
