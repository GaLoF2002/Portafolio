import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Portfolio } from "@/components/portfolio"
import { Technologies } from "@/components/technologies"
import { AIProjects } from "@/components/ai-projects"
import { Courses } from "@/components/courses"
import { Deployments } from "@/components/deployments"
import { Contact } from "@/components/contact"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Technologies />
        <AIProjects />
        <Courses />
        <Deployments />
        <Contact />
      </main>
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Galo Andres Estrella. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
