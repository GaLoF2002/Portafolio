import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, CheckCircle2, AlertCircle, Clock } from "lucide-react"

const deployments = [
  {
    name: "Portfolio Website",
    url: "https://portfolio.example.com",
    status: "active",
    date: "2024-01-15",
    description: "Sitio web personal con portafolio de proyectos",
  },
  {
    name: "E-Commerce API",
    url: "https://api.ecommerce.example.com",
    status: "active",
    date: "2024-02-20",
    description: "API REST para plataforma de comercio electrónico",
  },
  {
    name: "Analytics Dashboard",
    url: "https://analytics.example.com",
    status: "active",
    date: "2024-03-10",
    description: "Dashboard de análisis de datos en tiempo real",
  },
  {
    name: "Chat Application",
    url: "https://chat.example.com",
    status: "maintenance",
    date: "2024-01-05",
    description: "Aplicación de mensajería instantánea",
  },
  {
    name: "Blog Platform",
    url: "https://blog.example.com",
    status: "active",
    date: "2023-12-15",
    description: "Plataforma de blogging con CMS personalizado",
  },
  {
    name: "Task Manager",
    url: "https://tasks.example.com",
    status: "inactive",
    date: "2023-11-20",
    description: "Gestor de tareas y proyectos colaborativo",
  },
]

const statusConfig = {
  active: {
    label: "Activo",
    icon: CheckCircle2,
    variant: "default" as const,
    color: "text-green-500",
  },
  maintenance: {
    label: "Mantenimiento",
    icon: Clock,
    variant: "secondary" as const,
    color: "text-yellow-500",
  },
  inactive: {
    label: "Inactivo",
    icon: AlertCircle,
    variant: "outline" as const,
    color: "text-muted-foreground",
  },
}

export function Deployments() {
  return (
    <section id="deployments" className="py-24">
      <div className="container mx-auto px-4">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Despliegues en Producción</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Aplicaciones y servicios desplegados y funcionando en producción
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deployments.map((deployment, index) => {
            const config = statusConfig[deployment.status as keyof typeof statusConfig]
            const StatusIcon = config.icon

            return (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <StatusIcon className={`h-5 w-5 ${config.color}`} />
                    <Badge variant={config.variant}>{config.label}</Badge>
                  </div>
                  <CardTitle>{deployment.name}</CardTitle>
                  <CardDescription>{deployment.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">URL:</span>
                      <a
                        href={deployment.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline truncate"
                      >
                        {deployment.url.replace("https://", "")}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Fecha:</span>
                      <span>{new Date(deployment.date).toLocaleDateString("es-ES")}</span>
                    </div>
                  </div>

                  {deployment.status === "active" && (
                    <Button size="sm" variant="outline" asChild className="w-full bg-transparent">
                      <a href={deployment.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Visitar Sitio
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
