import { Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ProfileCard from "../components/ProfileCard"

export default function About() {
  return (
    <div className="min-h-screen bg-gray-900 py-12 pt-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">About Me</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Learn more about my journey, experience, and what drives me as a developer
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Profile Card Section */}
          <div className="lg:col-span-1 flex justify-center">
            <ProfileCard />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Bio */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">My Story</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-300 mb-4">
                    Hello! I'm Baibhav, a passionate full-stack developer with  experience of creating digital
                    solutions that make a difference. My journey in web development started during my computer science
                    studies, where I discovered my love for both the logical problem-solving of backend development and
                    the creative aspects of frontend design.
                  </p>
                  <p className="text-gray-300 mb-4">
                    I specialize in modern web technologies including React, Next.js, Node.js, and various databases.
                    I'm particularly interested in creating user-friendly applications that solve real-world problems
                    and provide exceptional user experiences.
                  </p>
                  <p className="text-gray-300">
                    When I'm not coding, you can find me exploring new technologies, contributing to open-source
                    projects, or enjoying outdoor activities. I believe in continuous learning and staying up-to-date
                    with the latest industry trends.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Experience */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border-l-2 border-blue-400 pl-4">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-white">React Web Developer</h3>
                      <span className="text-sm text-gray-400">2024-2025</span>
                    </div>
                    <p className="text-blue-400 font-medium mb-2">CodeTech IT  Solutions </p>
                    <p className="text-gray-300">
                      Lead development of multiple web applications using React, Next.js, and Node.js. Collaborated with
                      cross-functional teams to deliver high-quality solutions.
                    </p>
                  </div>

                  <div className="border-l-2 border-blue-400 pl-4">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-white">CSI PR Comittee</h3>
                      <span className="text-sm text-gray-400">2022 - 2023</span>
                    </div>
                    <p className="text-blue-400 font-medium mb-2">TCET</p>
                    <p className="text-gray-300">
                     Led publicity initiatives for technical events under the Computer Society of India, boosting participation 
through strategic campaigns.
                    </p>
                  </div>

                  <div className="border-l-2 border-blue-400 pl-4">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-white">TSDW Sport Support</h3>
                      <span className="text-sm text-gray-400">2023 - 2024</span>
                    </div>
                    <p className="text-blue-400 font-medium mb-2">TCET</p>
                    <p className="text-gray-300">
                    Supported sports event logistics and management as part of the TSDW working committee at TCET.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Education & Certifications */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Award className="w-5 h-5" />
                  Education & Certifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Bachelor of Engineering</h3>
                    <p className="text-blue-400 font-medium">Thakur College Of Engineering And Technology</p>
                    <p className="text-gray-400">2022 - 2026</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">GMS Holy School</h3>
                    <p className="text-blue-400 font-medium">HSC</p>
                    <p className="text-gray-400">85.83%</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">NL Dalmai High School</h3>
                    <p className="text-blue-400 font-medium">SSC</p>
                    <p className="text-gray-400">86%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
