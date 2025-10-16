import { Github, Linkedin, Mail, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Desarrollador Full Stack</p>
              <h1 className="text-4xl md:text-6xl font-bold text-balance">Galo Andres Estrella</h1>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Desarrollador apasionado por crear experiencias digitales excepcionales. Especializado en desarrollo web
              moderno, inteligencia artificial y soluciones escalables. Con experiencia en proyectos que combinan diseño
              elegante con código robusto.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <a href="#contact">Contáctame</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="#portfolio">Ver Proyectos</a>
              </Button>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="mailto:tu@email.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/tu-perfil"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/tu-usuario"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
              <Image
                src="/professional-developer-portrait.png"
                alt="Tu Nombre"
                width={320}
                height={320}
                className="relative rounded-full border-2 border-border object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
