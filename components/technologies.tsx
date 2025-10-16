import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const technologies = [
  { name: "JavaScript / TypeScript", level: 95, category: "Lenguajes" },
  { name: "Python", level: 90, category: "Lenguajes" },
  { name: "Java", level: 85, category: "Lenguajes" },
  { name: "React / Next.js", level: 95, category: "Frontend" },
  { name: "Angular", level: 80, category: "Frontend" },
  { name: "Node.js / Express", level: 90, category: "Backend" },
  { name: "Spring Boot", level: 85, category: "Backend" },
  { name: "PostgreSQL / MongoDB", level: 85, category: "Bases de Datos" },
  { name: "SQL", level: 90, category: "Bases de Datos" },
  { name: "TailwindCSS", level: 95, category: "Estilos" },
  { name: "Git / GitHub", level: 90, category: "Herramientas" },
  { name: "Docker", level: 80, category: "DevOps" },
  { name: "AWS / Vercel", level: 85, category: "Cloud" },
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
