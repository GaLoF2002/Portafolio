"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Award } from "lucide-react"

interface Course {
  title: string
  institution: string
  completionDate: string
  description: string
  skills: string[]
  certificateUrl: string
  courseUrl: string
}

const courses: Course[] = [
  {
    title: "Python for Data Science, AI & Development",
    institution: "IBM - Coursera",
    completionDate: "Enero 2022",
    description:
      "Curso completo sobre fundamentos de Machine Learning, incluyendo regresión, clasificación, redes neuronales y sistemas de recomendación.",
    skills: ["Python", "TensorFlow", "Scikit-learn", "Neural Networks"],
    certificateUrl: "https://coursera.org/share/01956dc8e7a388f04d9e05fcca62cf68",
    courseUrl: "https://www.coursera.org/learn/python-for-applied-data-science-ai",
  },
  {
    title: "Python Project for Data Engineering",
    institution: "Coursera Project Network",
    completionDate: "Marzo 2024",
    description:
      "Certificación completa en Data Engineering, cubriendo extracción, transformación y carga de datos.",
    skills: ["Python", "ETL", "Data Pipelines", "SQL, NoSQL, APIs"],
    certificateUrl: "https://www.coursera.org/account/accomplishments/verify/JP0BJ3WEZ1W6",
    courseUrl: "https://www.coursera.org/learn/python-project-for-data-engineering",
  },
  {
  title: "Agile Planning for Software Products",
  institution: "University of Alberta (Coursera)",
  completionDate: "Noviembre 2023",
  description:
    "Curso enfocado en la planificación ágil de proyectos de software.",
  skills: [
    "Requirements Analysis",
    "User Story",
    "Software Development",
    "Agile Project Management",
    "User Requirements Documents",
    "Sprint Planning",
    "Project Planning",
    "Agile Methodology"
  ],
  certificateUrl: "https://coursera.org/share/6b0d2ac3bff225d02c3cf52bb2fa14a3",
  courseUrl: "https://www.coursera.org/learn/agile-planning-for-software-products"
},
{
  title: "DevOps Culture and Mindset",
  institution: "University of California, Davis (Coursera)",
  completionDate: "Enero 2025",
  description:
    "Curso especializado en los fundamentos culturales y organizativos de DevOps. ",
  skills: [
    "DevOps",
    "Continuous Integration (CI)",
    "Continuous Delivery (CD)",
    "Automation",
    "Collaboration",
    "Agile Mindset",
    "Software Development Lifecycle (SDLC)",
    "Process Improvement",
    "Cultural Transformation"
  ],
  certificateUrl: "https://coursera.org/share/ebb56d10dd557d5164a3890f8b08456f",
  courseUrl: "https://www.coursera.org/learn/devops-culture-and-mindset"
}
]

export function Courses() {
  return (
    <section id="courses" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Cursos y Certificaciones</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
              Formación continua y certificaciones profesionales que respaldan mi experiencia técnica
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] bg-card border-border"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1 leading-tight">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">{course.institution}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-2">Completado: {course.completionDate}</p>

                <p className="text-sm mb-4 leading-relaxed">{course.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {course.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-4 border-t border-border">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                    <a
                      href={course.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <Award className="h-4 w-4" />
                      Certificado
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                    <a
                      href={course.courseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Ver Curso
                    </a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
