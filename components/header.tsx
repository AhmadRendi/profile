"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">T</span>
            </div>
            <span className="hidden sm:inline text-xl font-bold text-primary">TechCorp</span>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex gap-8">
            <a href="#home" className="text-foreground hover:text-primary transition">
              Home
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition">
              Tentang
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition">
              Layanan
            </a>
            <a href="#team" className="text-foreground hover:text-primary transition">
              Tim
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition">
              Kontak
            </a>
          </div>

          {/* CTA Button */}
          <button className="hidden md:inline-flex px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
            Hubungi Kami
          </button>

          {/* Mobile menu button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a href="#home" className="block py-2 px-4 hover:bg-muted rounded-lg transition">
              Home
            </a>
            <a href="#about" className="block py-2 px-4 hover:bg-muted rounded-lg transition">
              Tentang
            </a>
            <a href="#services" className="block py-2 px-4 hover:bg-muted rounded-lg transition">
              Layanan
            </a>
            <a href="#team" className="block py-2 px-4 hover:bg-muted rounded-lg transition">
              Tim
            </a>
            <a href="#contact" className="block py-2 px-4 hover:bg-muted rounded-lg transition">
              Kontak
            </a>
            <button className="w-full mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
              Hubungi Kami
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
