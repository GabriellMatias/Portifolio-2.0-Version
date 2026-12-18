export function ResumeLink({ primary = false }: { primary?: boolean }) {
  return <a className={'button ' + (primary ? 'primary' : 'secondary')} href="/Gabriel-Matias-Resume.pdf" download="Gabriel-Matias-Resume.pdf">Download résumé <span aria-hidden="true">↓</span><span className="file-type">PDF</span></a>
}
