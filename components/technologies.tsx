import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const technologies = [
  { name: "JavaScript", level: 90, category: "Lenguajes" },
  { name: "TypeScript", level: 85, category: "Lenguajes" },
  { name: "Python", level: 85, category: "Lenguajes" },
  { name: "Java", level: 75, category: "Lenguajes" },
  { name: "React", level: 90, category: "Frontend" },
  { name: "Next.js", level: 80, category: "Frontend" },
  { name: "Angular", level: 75, category: "Frontend" },
  { name: "Node.js", level: 90, category: "Backend" },
  { name: "Express", level: 85, category: "Backend" },
  { name: "Spring Boot", level: 80, category: "Backend" },
  { name: "PostgreSQL", level: 80, category: "Bases de Datos" },
  { name: "MongoDB", level: 80, category: "Bases de Datos" },
  { name: "SQL", level: 85, category: "Bases de Datos" },
  { name: "TailwindCSS", level: 90, category: "Estilos" },
  { name: "Git", level: 85, category: "Herramientas" },
  { name: "GitHub", level: 80, category: "Herramientas" },
  { name: "Docker", level: 75, category: "DevOps" },
  { name: "AWS", level: 80, category: "Cloud" },
  { name: "Vercel", level: 85, category: "Cloud" },
]

const categories = Array.from(new Set(technologies.map((t) => t.category)))

export function Technologies() {
  return (
    <section id="technologies" className="py-24">
      <div className="container mx-auto px-4">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Tecnologías</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Stack tecnológico y herramientas que domino para crear soluciones robustas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <Card key={category}>
              <CardHeader>
                <CardTitle className="text-xl">{category}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {technologies
                  .filter((tech) => tech.category === category)
                  .map((tech) => (
                    <div key={tech.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{tech.name}</span>
                        <span className="text-sm text-muted-foreground">{tech.level}%</span>
                      </div>
                      <Progress value={tech.level} className="h-2" />
                    </div>
                  ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
