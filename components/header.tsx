"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Calendar, Search, User } from "lucide-react"
import { ThemeSelector } from "@/components/theme-selector"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center neon-glow">
              <Calendar className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              EventSphere
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#events" className="text-foreground hover:text-primary transition-colors duration-200">
              Events
            </a>
            <a href="#categories" className="text-foreground hover:text-primary transition-colors duration-200">
              Categories
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors duration-200">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors duration-200">
              Contact
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="neumorphic hover:neon-glow transition-all duration-300">
              <Search className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="neumorphic hover:neon-glow transition-all duration-300">
              <User className="w-4 h-4" />
            </Button>
            <ThemeSelector />
            <Button className="gradient-theme-glow text-white hover:scale-105 transition-all duration-300">
              Create Event
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden neumorphic"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 glass border-t animate-slide-up">
            <nav className="flex flex-col space-y-4">
              <a href="#events" className="text-foreground hover:text-primary transition-colors duration-200">
                Events
              </a>
              <a href="#categories" className="text-foreground hover:text-primary transition-colors duration-200">
                Categories
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors duration-200">
                About
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors duration-200">
                Contact
              </a>
              <div className="flex flex-col space-y-2 pt-4 border-t">
                <Button variant="outline" className="justify-start bg-transparent">
                  <Search className="w-4 h-4 mr-2" />
                  Search Events
                </Button>
                <Button variant="outline" className="justify-start bg-transparent">
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
                <div className="flex justify-center">
                  <ThemeSelector />
                </div>
                <Button className="gradient-theme-glow text-white">Create Event</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
