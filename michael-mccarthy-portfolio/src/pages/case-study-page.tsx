import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { ButtonLink } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import SiteHeader from "@/components/site-header"
import { projects, type Project, type ProjectBlock } from "@/data/projects"

function TextBlock({ block }: { block: ProjectBlock }) {
  return (
    <div className="case-block">
      <h3>{block.title}</h3>
      {block.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {block.bullets && (
        <ul className="case-list">
          {block.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
      {block.images && (
        <div className="case-gallery">
          {block.images.map((item) => (
            <figure
              className={
                item.width && item.height && item.height > item.width * 1.25
                  ? "is-portrait"
                  : undefined
              }
              key={item.src}
            >
              <img
                alt={item.alt}
                height={item.height}
                loading="lazy"
                src={item.src}
                width={item.width}
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  )
}

function CaseStudyPage({ project }: { project: Project }) {
  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <div className="portfolio-page case-page">
      <SiteHeader />
      <main id="main-content" className="case-main shell">
        <Breadcrumb className="case-breadcrumb">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/#work">Selected work</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{project.cardTitle}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <header className="case-hero">
          <Badge variant="outline">{project.category}</Badge>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </header>

        <figure className="case-cover">
          <img
            alt={project.cover.alt}
            height={project.cover.height}
            src={project.cover.src}
            width={project.cover.width}
          />
          <figcaption>{project.cover.caption}</figcaption>
        </figure>

        <section className="project-overview" aria-labelledby="overview-title">
          <div className="overview-copy">
            <p className="eyebrow">Project overview</p>
            <h2 id="overview-title">The challenge</h2>
            <p className="project-goal">{project.goal}</p>
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Card className="project-facts">
            <CardHeader>
              <p className="eyebrow">At a glance</p>
              <CardTitle>{project.client}</CardTitle>
            </CardHeader>
            <CardContent>
              <dl>
                <div>
                  <dt>Client</dt>
                  <dd>{project.client}</dd>
                </div>
                <div>
                  <dt>Project type</dt>
                  <dd>{project.projectType}</dd>
                </div>
                {project.duration && (
                  <div>
                    <dt>Duration</dt>
                    <dd>{project.duration}</dd>
                  </div>
                )}
                <div>
                  <dt>My role</dt>
                  <dd>{project.role}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </section>

        <Separator className="phase-separator" />
        <nav className="phase-nav" aria-label="Case study sections">
          {project.phases.map((phase, index) => (
            <a href={`#${phase.id}`} key={`${phase.id}-${index}`}>
              <span>0{index + 1}</span>
              {phase.label}
              <ArrowRight aria-hidden="true" />
            </a>
          ))}
        </nav>
        <Separator className="phase-separator" />

        <div className="case-phases">
          {project.phases.map((phase, index) => (
            <div className="case-phase-group" key={`${phase.id}-${index}`}>
              <section
                aria-labelledby={`${phase.id}-title`}
                className="case-phase"
                id={phase.id}
              >
                <div className="phase-marker">
                  <Badge variant="secondary">0{index + 1}</Badge>
                  <span>{phase.label}</span>
                </div>
                <div className="phase-content">
                  <h2 id={`${phase.id}-title`}>{phase.title}</h2>
                  {phase.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {phase.bullets && (
                    <ul className="case-list">
                      {phase.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {phase.blocks?.map((block) => (
                    <TextBlock block={block} key={block.title} />
                  ))}
                </div>
              </section>
              {index < project.phases.length - 1 && (
                <Separator className="case-phase-separator" />
              )}
            </div>
          ))}
        </div>

        <nav className="next-project" aria-label="Case study navigation">
          <ButtonLink
            className="all-work-link"
            href="/#work"
            variant="ghost"
            size="sm"
          >
            <ArrowLeft data-icon="inline-start" aria-hidden="true" />
            Back to all work
          </ButtonLink>
          <ButtonLink
            className="next-project-link"
            href={`/work/${nextProject.slug}`}
            variant="ghost"
            size="sm"
          >
            <span>
              <small>Up next</small>
              {nextProject.cardTitle}
            </span>
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </ButtonLink>
        </nav>
        {project.originalUrl && (
          <p className="original-link">
            <ButtonLink
              href={project.originalUrl}
              rel="noreferrer"
              target="_blank"
              variant="link"
              size="sm"
            >
              View the original case study
              <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
            </ButtonLink>
          </p>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer shell">
      <Separator className="footer-separator" />
      <div className="site-footer-inner">
        <a className="brand" href="/" aria-label="Michael McCarthy, home">
          <span aria-hidden="true">M</span>
          Michael McCarthy
        </a>
        <p>Independent designer. Curious by default.</p>
        <a href="/#contact">Get in touch</a>
      </div>
    </footer>
  )
}

export default CaseStudyPage
