import Link from "next/link"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import GalaxyBackground from "./components/GalaxyBackground"

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <GalaxyBackground />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
              BM
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
              Hi, I'm <span className="text-blue-400">Baibhav Mishra</span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-200 mb-8">Full Stack Developer</p>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-12">
              I create beautiful, responsive web applications with modern technologies. Passionate about clean code,
              user experience, and innovative solutions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-lg">
              <Link href="/projects" className="flex items-center gap-2">
                View My Work
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white bg-transparent"
            >
              <Download className="w-4 h-4 mr-2" />
              Download CV
            </Button>
          </div>

          <div className="flex justify-center gap-6">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-white hover:text-blue-400 hover:bg-white/10"
            >
              <Github className="w-5 h-5" />
            </Button>
          <a
  href="https://www.linkedin.com/in/baibhav-mishra-60a1a4292/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    variant="ghost"
    size="icon"
    className="rounded-full text-white hover:text-blue-400 hover:bg-white/10"
  >
    <Linkedin className="w-5 h-5" />
  </Button>
</a>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-white hover:text-blue-400 hover:bg-white/10"
            >
              <Mail className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

    </div>
  )
}
