import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Platafoma E-Commerce Constructora",
    description:
      "Plataforma de comercio electrónico para una constructora, permitiendo a los usuarios explorar cada propiedad y darle seguimiento a su proceso de compra. Demo Contraseña: admin@example.com / Admin123",
    image: "/modern-ecommerce-website.png",
    stack: ["React.js", "Node.js", "Stripe", "MongoDB", "Tailwind CSS", "Express.js","Jest"],
    demo: "https://alphaeco-pre-ee5eff38dfb4.herokuapp.com/",
    code: "https://github.com/GaLoF2002/ProyectoCapstone",
  },
  {
    title: "Dashboard Analytics",
    description:
      "Dashboard interactivo para visualización de datos en tiempo real con gráficos y métricas personalizables.",
    image: "/analytics-dashboard-dark-theme.png",
    stack: ["React", "D3.js", "Node.js", "MongoDB", "Socket.io"],
    demo: "https://demo.example.com",
    code: "https://github.com/tu-usuario/proyecto",
  },
  {
    title: "Social Media App",
    description: "Aplicación social con sistema de posts, comentarios, likes y mensajería en tiempo real.",
    image: "/social-media-app-interface.png",
    stack: ["Next.js", "Supabase", "TailwindCSS", "Vercel"],
    demo: "https://demo.example.com",
    code: "https://github.com/tu-usuario/proyecto",
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Portafolio</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Proyectos destacados que demuestran mi experiencia en desarrollo web full-stack
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild className="flex-1 bg-transparent">
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild className="flex-1 bg-transparent">
                    <a href={project.code} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Código
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
