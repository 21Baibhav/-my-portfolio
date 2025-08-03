import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    id: 1,
    title: "Weather App",
    description:
      "A responsive weather application that provides current weather conditions, forecasts, and interactive maps using external APIs.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React.js", "TypeScript", "Tailwind CSS","OpenWeather API"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Auction Cricket Platform",
    description:
      "Offers a dynamic, real-time player bidding experience, allowing users to create custom teams through strategic auctions. It combines competitive gameplay with engaging team management for cricket fans.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["Html", "Node.js", "CSS", "JavaScript"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "To-Do List",
    description:"Complete daily tasks like study, exercise, and emails Plan tomorrow’s schedule and review pending work",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React", "html","javascript", "CSS3"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
 
]

export default function Projects() {
  const featuredProjects = projects.filter((project) => project.featured)
  const otherProjects = projects.filter((project) => !project.featured)

  return (
    <div className="min-h-screen bg-gray-900 py-12 pt-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">My Projects</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Here's a collection of projects I've worked on, showcasing my skills in web development and problem-solving
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8">Featured Projects</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <Card
                key={project.id}
                className="overflow-hidden hover:shadow-2xl transition-shadow bg-gray-800/50 border-gray-700"
              >
                <div className="aspect-video bg-gradient-to-r from-blue-400 to-purple-500 relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-white">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs bg-gray-700 text-gray-300 border-gray-600"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button size="sm" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex items-center gap-2 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-8">Other Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project) => (
              <Card
                key={project.id}
                className="overflow-hidden hover:shadow-2xl transition-shadow bg-gray-800/50 border-gray-700"
              >
                <div className="aspect-video bg-gradient-to-r from-green-400 to-blue-500 relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg text-white">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs bg-gray-700 text-gray-300 border-gray-600"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs bg-gray-700 text-gray-300 border-gray-600">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex items-center gap-1 text-xs bg-blue-600 hover:bg-blue-700">
                      <ExternalLink className="w-3 h-3" />
                      Demo
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex items-center gap-1 text-xs bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700"
                    >
                      <Github className="w-3 h-3" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        
      </div>
    </div>
  )
}
