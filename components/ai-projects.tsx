import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, Database, ExternalLink } from "lucide-react"

const aiProjects = [
  {
    title: "Clasificador de Imágenes",
    description: "Modelo de deep learning para clasificación de imágenes usando CNN con TensorFlow.",
    model: "ResNet-50 Fine-tuned",
    dataset: "ImageNet + Custom Dataset (10k imágenes)",
    accuracy: "94.5%",
    links: [
      { label: "Notebook", url: "https://colab.research.google.com" },
      { label: "Dataset", url: "https://kaggle.com" },
    ],
    tags: ["TensorFlow", "CNN", "Computer Vision"],
  },
  {
    title: "Análisis de Sentimientos",
    description: "Sistema de NLP para análisis de sentimientos en redes sociales en tiempo real.",
    model: "BERT Fine-tuned",
    dataset: "Twitter Sentiment Dataset (100k tweets)",
    accuracy: "91.2%",
    links: [
      { label: "Demo", url: "https://demo.example.com" },
      { label: "Paper", url: "https://arxiv.org" },
    ],
    tags: ["NLP", "BERT", "PyTorch"],
  },
  {
    title: "Sistema de Recomendación",
    description: "Motor de recomendaciones basado en collaborative filtering y content-based filtering.",
    model: "Hybrid Recommender System",
    dataset: "MovieLens 25M",
    accuracy: "RMSE: 0.82",
    links: [
      { label: "GitHub", url: "https://github.com" },
      { label: "API", url: "https://api.example.com" },
    ],
    tags: ["ML", "Scikit-learn", "Collaborative Filtering"],
  },
]

export function AIProjects() {
  return (
    <section id="ai-projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Inteligencia Artificial & Machine Learning</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Proyectos de IA y ML explorando diferentes técnicas y aplicaciones
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiProjects.map((project, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-muted-foreground min-w-20">Modelo:</span>
                    <span className="font-medium">{project.model}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Database className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{project.dataset}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-muted-foreground min-w-20">Precisión:</span>
                    <span className="font-medium text-primary">{project.accuracy}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <Button key={link.label} size="sm" variant="outline" asChild>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3 mr-2" />
                        {link.label}
                      </a>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
