"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, User, Code, Briefcase, Mail } from "lucide-react"

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: User },
  { name: "Skills", href: "/skills", icon: Code },
  { name: "Projects", href: "/projects", icon: Briefcase },
  { name: "Contact", href: "/contact", icon: Mail },
]

export default function GooeyNav() {
  const [activeIndex, setActiveIndex] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const currentIndex = navigation.findIndex((item) => item.href === pathname)
    setActiveIndex(currentIndex >= 0 ? currentIndex : 0)
  }, [pathname])

  return (
    <>
      <style jsx>{`
        .gooey {
          filter: url(#gooey);
        }
      `}</style>

      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="gooey"
            />
            <feBlend in="SourceGraphic" in2="gooey" />
          </filter>
        </defs>
      </svg>

      <nav className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="gooey">
          <div className="relative bg-white/10 backdrop-blur-md rounded-full p-2 border border-white/20 shadow-2xl">
            {/* Active indicator */}
            <div
              className="absolute top-2 left-2 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-transform duration-500 ease-out shadow-lg"
              style={{
                transform: `translateX(${activeIndex * 56}px)`,
              }}
            />

            {/* Navigation items */}
            <div className="relative flex space-x-2">
              {navigation.map((item, index) => {
                const Icon = item.icon
                const isActive = index === activeIndex

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group ${
                      isActive ? "text-white" : "text-white/70 hover:text-white"
                    }`}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <Icon className="w-5 h-5 z-10" />

                    {/* Tooltip */}
                    <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <div className="bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                        {item.name}
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
