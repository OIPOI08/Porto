'use client'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 w-full bg-[#1e2749]/95 backdrop-blur-sm z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-yellow-400 bg-clip-text text-transparent">
            MyLife
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('hero')} className="hover:text-blue-400 transition">Home</button>
            <button onClick={() => scrollToSection('portfolio')} className="hover:text-blue-400 transition">Portfolio</button>
            <button onClick={() => scrollToSection('journey')} className="hover:text-blue-400 transition">Journey</button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#2d3561] px-4 py-3 space-y-3">
          <button onClick={() => scrollToSection('hero')} className="block w-full text-left hover:text-blue-400">Home</button>
          <button onClick={() => scrollToSection('portfolio')} className="block w-full text-left hover:text-blue-400">Portfolio</button>
          <button onClick={() => scrollToSection('journey')} className="block w-full text-left hover:text-blue-400">Journey</button>
        </div>
      )}
    </nav>
  )
}