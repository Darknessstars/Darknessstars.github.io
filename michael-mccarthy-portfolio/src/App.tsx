import { useEffect, useState } from "react"

import PortfolioHomePage from "@/pages/portfolio-home-page"
import CaseStudyPage from "@/pages/case-study-page"
import { projects } from "@/data/projects"

function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const handleNavigation = () => setPathname(window.location.pathname)
    window.addEventListener("popstate", handleNavigation)
    return () => window.removeEventListener("popstate", handleNavigation)
  }, [])

  const projectSlug = pathname.match(/^\/work\/([^/]+)\/?$/)?.[1]
  const project = projects.find((item) => item.slug === projectSlug)

  if (project) {
    return <CaseStudyPage project={project} />
  }

  return <PortfolioHomePage />
}

export default App
