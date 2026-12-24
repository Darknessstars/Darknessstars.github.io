import { ButtonLink } from "@/components/ui/button"

function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="/" aria-label="Michael McCarthy, home">
            <span aria-hidden="true">M</span>
            Michael McCarthy
          </a>
          <nav aria-label="Primary navigation">
            <a href="/#work">Case studies</a>
            <a href="/#about">About me</a>
            <a href="/#contact">Contact</a>
          </nav>
          <ButtonLink
            className="header-contact rounded-full"
            href="mailto:mike@mikedmccarthy.com"
            size="sm"
            variant="outline"
          >
            Let’s talk
          </ButtonLink>
        </div>
      </header>
    </>
  )
}

export default SiteHeader
