import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React", level: 90, color: "bg-blue-500" },
      { name: "Next.js", level: 80, color: "bg-gray-800" },
      { name: "TypeScript", level: 70, color: "bg-blue-600" },
      { name: "Tailwind CSS", level: 80, color: "bg-cyan-500" },
      { name: "HTML/CSS", level: 95, color: "bg-orange-500" },
      { name: "JavaScript", level: 90, color: "bg-yellow-500" },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", level: 85, color: "bg-green-600" },
      { name: "Python", level: 75, color: "bg-blue-500" },
      { name: "MongoDB", level: 75, color: "bg-green-500" },
      { name: "REST APIs", level: 90, color: "bg-purple-500" },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", level: 90, color: "bg-red-500" },
      { name: "Vercel", level: 85, color: "bg-black" },
      { name: "VS Code", level: 95, color: "bg-blue-500" },
    ],
  },
]

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Tailwind CSS",
  "Git",
  "Vercel",
  "Python",
  "JavaScript",
  "HTML",
  "CSS",
  "REST APIs",
]

export default function Skills() {
  return (
    <div className="min-h-screen bg-gray-900 py-12 pt-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">My Skills</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive overview of my technical skills and expertise across different technologies
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card key={index} className="h-fit bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-xl text-center text-white">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                        <span className="text-sm text-gray-400">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* All Technologies */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-white">Technologies I Work With</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3 justify-center">
              {technologies.map((tech, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-4 py-2 text-sm bg-gray-700 text-gray-300 hover:bg-blue-600 hover:text-white transition-colors cursor-default border-gray-600"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Soft Skills */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-white mb-8">Soft Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Problem Solving", description: "Analytical thinking and creative solutions" },
              { title: "Team Collaboration", description: "Effective communication and teamwork" },
              { title: "Project Management", description: "Agile methodologies and time management" },
              { title: "Continuous Learning", description: "Staying updated with latest technologies" },
            ].map((skill, index) => (
              <Card key={index} className="text-center bg-gray-800/50 border-gray-700">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{skill.title}</h3>
                  <p className="text-gray-300 text-sm">{skill.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
