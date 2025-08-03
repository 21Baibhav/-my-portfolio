"use client"

import { useState } from "react"
import { MapPin, Calendar, Mail, Phone, Github, Linkedin, Twitter, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProfileCard() {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className="relative w-full max-w-sm mx-auto h-96 perspective-1000">
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front of card */}
        <div className="absolute inset-0 w-full h-full backface-hidden">
          <div className="w-full h-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl overflow-hidden">
            <div className="relative h-full p-6 flex flex-col items-center justify-center text-white">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 left-4 w-20 h-20 border border-white/30 rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-16 h-16 border border-white/30 rounded-full"></div>
                <div className="absolute top-1/2 right-8 w-8 h-8 border border-white/30 rounded-full"></div>
              </div>

              {/* Profile image */}
              <div className="relative mb-4">
                <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center text-2xl font-bold shadow-lg">
                  BM
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
              </div>

              {/* Name and title */}
              <h2 className="text-2xl font-bold mb-1">Baibhav Mishra</h2>
              <p className="text-blue-100 mb-4 text-center">Full Stack Developer</p>

              {/* Quick info */}
              <div className="space-y-2 text-sm text-center">
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Mumbai, India</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Available for work</span>
                </div>
              </div>

              {/* Flip indicator */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="text-xs text-white/70 animate-pulse">Click to flip</div>
              </div>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
          <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-2xl overflow-hidden">
            <div className="relative h-full p-6 flex flex-col text-white">
              {/* Header */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2">Contact Info</h3>
                <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
              </div>

              {/* Contact details */}
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Email</p>
                    <p className="text-sm">baibhavmishra21@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <Phone className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Phone</p>
                    <p className="text-sm">+91 7977179003</p>
                  </div>
                </div>

                {/* Social links */}
                <div className="pt-4">
                  <p className="text-xs text-gray-400 mb-3">Follow me</p>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20">
                      <Github className="w-4 h-4" />
                    </Button>
                  <a
  href="https://www.linkedin.com/in/baibhav-mishra-60a1a4292/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    variant="ghost"
    size="icon"
    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20"
  >
    <Linkedin className="w-4 h-4" />
  </Button>
</a>
                    <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20">
                      <Twitter className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Download CV button */}
              <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
