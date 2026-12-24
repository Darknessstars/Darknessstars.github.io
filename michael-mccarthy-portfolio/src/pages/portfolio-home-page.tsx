import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { ButtonLink } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import SiteHeader from "@/components/site-header"
import { projects } from "@/data/projects"

function PortfolioHomePage() {
  return (
    <div className="portfolio-page">
      <SiteHeader />
      <main id="main-content">
        <section className="hero shell" aria-labelledby="hero-title">
          <Badge className="hero-badge" variant="outline">
            User experience designer
          </Badge>
          <h1 id="hero-title">
            Hi, I’m Michael<span className="hero-period">.</span>
          </h1>
          <p className="hero-copy">
            I make complex experiences feel clear, useful, and human.
          </p>
          <p className="hero-detail">
            User experience designer and creative problem-solver.
          </p>
          <ButtonLink
            className="hero-button rounded-full"
            href="#work"
            size="lg"
          >
            Explore selected work
            <ArrowDown data-icon="inline-end" aria-hidden="true" />
          </ButtonLink>
          <span className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <span className="hero-orbit hero-orbit-two" aria-hidden="true" />
        </section>

        <section id="work" className="work-section shell" aria-labelledby="work-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected projects</p>
              <h2 id="work-title">
                Work that makes complex experiences clearer
              </h2>
            </div>
            <p className="section-intro">
              A selection of digital products designed around the people who
              use them.
            </p>
          </div>
          <div className="work-grid">
            {projects.map((project, index) => (
              <Card className="project-card" key={project.slug}>
                <a
                  aria-label={`View ${project.cardTitle} case study`}
                  className="project-card-link"
                  href={`/work/${project.slug}`}
                >
                  <div className="project-image-wrap">
                    <img
                      alt={project.cover.alt}
                      className="project-image"
                      loading={index < 2 ? "eager" : "lazy"}
                      src={project.cover.src}
                    />
                    <span className="project-arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <CardHeader className="project-card-header">
                    <Badge variant="secondary">{project.category}</Badge>
                    <CardTitle>{project.cardTitle}</CardTitle>
                  </CardHeader>
                  <CardContent className="project-card-content">
                    <CardDescription>{project.cardSummary}</CardDescription>
                  </CardContent>
                  <CardFooter className="project-card-footer">
                    <span className="project-read-more">
                      View case study
                      <ArrowRight aria-hidden="true" />
                    </span>
                  </CardFooter>
                </a>
              </Card>
            ))}
          </div>
        </section>

        <section
          id="about"
          className="about-section-shell shell"
          aria-labelledby="about-title"
        >
          <Card className="about-section">
            <CardHeader className="about-heading">
              <p className="eyebrow">A little about me</p>
              <h2 id="about-title">
                Designing for people, not just screens.
              </h2>
            </CardHeader>
            <CardContent className="about-copy">
              <p>
                I work across web portals, mobile commerce, and in-store point
                of sale—using research, workflows, and iterative design to make
                complex tasks easier.
              </p>
              <p>
                The case studies show how I partner with stakeholders and users
                to shape useful, thoughtful experiences from discovery through
                delivery.
              </p>
              <ButtonLink
                className="text-link"
                href="#contact"
                variant="link"
                size="sm"
              >
                Get to know my work
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </ButtonLink>
            </CardContent>
            <Separator className="about-separator" />
            <div className="about-stats" aria-label="Areas of experience">
              <Card size="sm" className="about-stat">
                <CardHeader>
                  <Badge variant="outline">01</Badge>
                  <CardTitle>Research &amp; discovery</CardTitle>
                </CardHeader>
              </Card>
              <Card size="sm" className="about-stat">
                <CardHeader>
                  <Badge variant="outline">02</Badge>
                  <CardTitle>Product strategy</CardTitle>
                </CardHeader>
              </Card>
              <Card size="sm" className="about-stat">
                <CardHeader>
                  <Badge variant="outline">03</Badge>
                  <CardTitle>Interaction design</CardTitle>
                </CardHeader>
              </Card>
            </div>
          </Card>
        </section>

        <section
          id="contact"
          className="contact-section shell"
          aria-labelledby="contact-title"
        >
          <Card className="contact-inner">
            <CardHeader className="contact-heading">
              <p className="eyebrow">Like what you see?</p>
              <h2 id="contact-title">
                Let’s make something
                <br />
                meaningful.
              </h2>
              <CardDescription>
                Get in touch or explore my professional profiles.
              </CardDescription>
            </CardHeader>
            <CardContent className="contact-links">
              <ButtonLink
                className="contact-primary rounded-full"
                href="mailto:mike@mikedmccarthy.com"
                size="lg"
              >
                Say hello
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="https://www.linkedin.com/in/mmccdesign/"
                rel="noreferrer"
                target="_blank"
                variant="ghost"
                size="sm"
              >
                LinkedIn
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="https://cargocollective.com/mikedmccarthy"
                rel="noreferrer"
                target="_blank"
                variant="ghost"
                size="sm"
              >
                Original Cargo portfolio
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </ButtonLink>
            </CardContent>
          </Card>
        </section>
      </main>
      <footer className="site-footer shell">
        <Separator className="footer-separator" />
        <div className="site-footer-inner">
          <a className="brand" href="/" aria-label="Michael McCarthy, home">
            <span aria-hidden="true">M</span>
            Michael McCarthy
          </a>
          <p>Independent designer. Curious by default.</p>
          <a href="#main-content">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default PortfolioHomePage
