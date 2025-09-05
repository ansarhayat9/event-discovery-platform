"use client"

import { Button } from "@/components/ui/button"
import { Search, Calendar, Users, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-16 overflow-hidden min-h-screen flex items-center hero-glow-bg">
      {/* Main Background with Image */}
      <div className="absolute inset-0 -z-20">
        {/* Primary Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/futuristic-tech-conference-with-holographic-displa.jpg')`,
            filter: 'brightness(0.25) contrast(1.3) saturate(0.7) blur(1px)'
          }}
        />
        
        {/* Secondary Background Layer */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: `url('/neon-music-festival-with-laser-lights-and-crowd.jpg')`,
            filter: 'brightness(0.2) contrast(1.5) saturate(0.6) blur(2px)',
            backgroundPosition: 'center right'
          }}
        />
        
        {/* Tertiary Background Layer */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('/digital-art-gallery-with-holographic-artworks.jpg')`,
            filter: 'brightness(0.15) contrast(1.4) saturate(0.5) blur(3px)',
            backgroundPosition: 'center left'
          }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-slate-900/40 to-slate-800/50" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Large floating orbs with enhanced glow */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full animate-float" 
             style={{ 
               background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
               boxShadow: '0 0 100px #3b82f6, 0 0 200px #3b82f6, 0 0 300px #3b82f6, 0 0 400px #3b82f6',
               filter: 'blur(40px)',
               opacity: 0.6
             }} />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full animate-bounce-slow"
          style={{ 
            animationDelay: "2s",
            background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
            boxShadow: '0 0 120px #60a5fa, 0 0 240px #60a5fa, 0 0 360px #60a5fa, 0 0 480px #60a5fa',
            filter: 'blur(50px)',
            opacity: 0.5
          }}
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full animate-scale-pulse"
             style={{
               background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
               boxShadow: '0 0 150px #1d4ed8, 0 0 300px #1d4ed8, 0 0 450px #1d4ed8, 0 0 600px #1d4ed8',
               filter: 'blur(60px)',
               opacity: 0.4
             }} />
        
        {/* Medium floating elements with glow */}
        <div className="absolute top-10 right-1/4 w-32 h-32 rounded-full animate-rotate-slow" 
             style={{ 
               background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
               boxShadow: '0 0 60px #3b82f6, 0 0 120px #3b82f6, 0 0 180px #3b82f6',
               filter: 'blur(30px)',
               opacity: 0.7
             }} />
        <div
          className="absolute bottom-10 left-1/4 w-48 h-48 rounded-full animate-float"
          style={{ 
            animationDelay: "4s", 
            background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
            boxShadow: '0 0 80px #60a5fa, 0 0 160px #60a5fa, 0 0 240px #60a5fa',
            filter: 'blur(40px)',
            opacity: 0.6
          }}
        />
        
        {/* Additional atmospheric elements with glow */}
        <div className="absolute top-1/3 right-1/3 w-24 h-24 rounded-full animate-float" 
             style={{ 
               background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', 
               animationDelay: "1s",
               boxShadow: '0 0 40px #1d4ed8, 0 0 80px #1d4ed8, 0 0 120px #1d4ed8',
               filter: 'blur(25px)',
               opacity: 0.8
             }} />
        <div className="absolute bottom-1/3 left-1/3 w-40 h-40 rounded-full animate-bounce-slow" 
             style={{ 
               background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', 
               animationDelay: "3s",
               boxShadow: '0 0 70px #3b82f6, 0 0 140px #3b82f6, 0 0 210px #3b82f6',
               filter: 'blur(35px)',
               opacity: 0.6
             }} />
        
        {/* Additional glowing orbs for more atmosphere */}
        <div className="absolute top-1/5 right-1/6 w-20 h-20 rounded-full animate-float" 
             style={{ 
               background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', 
               animationDelay: "0.8s",
               boxShadow: '0 0 50px #3b82f6, 0 0 100px #3b82f6, 0 0 150px #3b82f6',
               filter: 'blur(20px)',
               opacity: 0.8
             }} />
        <div className="absolute bottom-1/5 left-1/6 w-28 h-28 rounded-full animate-bounce-slow" 
             style={{ 
               background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', 
               animationDelay: "2.2s",
               boxShadow: '0 0 60px #1d4ed8, 0 0 120px #1d4ed8, 0 0 180px #1d4ed8',
               filter: 'blur(30px)',
               opacity: 0.7
             }} />
        <div className="absolute top-2/3 right-1/8 w-16 h-16 rounded-full animate-float" 
             style={{ 
               background: 'linear-gradient(135deg, #60a5fa, #3b82f6)', 
               animationDelay: "1.8s",
               boxShadow: '0 0 30px #60a5fa, 0 0 60px #60a5fa, 0 0 90px #60a5fa',
               filter: 'blur(15px)',
               opacity: 0.9
             }} />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.1]" style={{
          backgroundImage: `
            linear-gradient(#3b82f6 1px, transparent 1px),
            linear-gradient(90deg, #3b82f6 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
        
        {/* Animated grid lines */}
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage: `
            linear-gradient(#60a5fa 2px, transparent 2px),
            linear-gradient(90deg, #60a5fa 2px, transparent 2px)
          `,
          backgroundSize: '100px 100px',
          animation: 'grid-move 20s linear infinite'
        }} />
        
        {/* Subtle noise texture */}
        <div className="absolute inset-0 opacity-[0.08]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }} />
        
        {/* Enhanced particle effects with glow */}
        <div className="absolute top-1/4 left-1/5 w-3 h-3 rounded-full animate-pulse" 
             style={{ 
               backgroundColor: '#3b82f6', 
               animationDelay: '0.5s',
               boxShadow: '0 0 20px #3b82f6, 0 0 40px #3b82f6, 0 0 60px #3b82f6',
               opacity: 0.8
             }} />
        <div className="absolute top-1/2 right-1/5 w-2 h-2 rounded-full animate-pulse" 
             style={{ 
               backgroundColor: '#1d4ed8', 
               animationDelay: '1.5s',
               boxShadow: '0 0 15px #1d4ed8, 0 0 30px #1d4ed8, 0 0 45px #1d4ed8',
               opacity: 0.9
             }} />
        <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 rounded-full animate-pulse" 
             style={{ 
               backgroundColor: '#60a5fa', 
               animationDelay: '2.5s',
               boxShadow: '0 0 18px #60a5fa, 0 0 36px #60a5fa, 0 0 54px #60a5fa',
               opacity: 0.8
             }} />
        <div className="absolute top-3/4 right-1/3 w-2 h-2 rounded-full animate-pulse" 
             style={{ 
               backgroundColor: '#3b82f6', 
               animationDelay: '3.5s',
               boxShadow: '0 0 15px #3b82f6, 0 0 30px #3b82f6, 0 0 45px #3b82f6',
               opacity: 0.9
             }} />
        
        {/* Additional glowing particles */}
        <div className="absolute top-1/6 right-1/4 w-2 h-2 rounded-full animate-pulse" 
             style={{ 
               backgroundColor: '#1d4ed8', 
               animationDelay: '0.8s',
               boxShadow: '0 0 12px #1d4ed8, 0 0 24px #1d4ed8, 0 0 36px #1d4ed8',
               opacity: 0.7
             }} />
        <div className="absolute bottom-1/6 left-1/4 w-3 h-3 rounded-full animate-pulse" 
             style={{ 
               backgroundColor: '#60a5fa', 
               animationDelay: '2.8s',
               boxShadow: '0 0 16px #60a5fa, 0 0 32px #60a5fa, 0 0 48px #60a5fa',
               opacity: 0.8
             }} />
        <div className="absolute top-2/3 left-1/6 w-2 h-2 rounded-full animate-pulse" 
             style={{ 
               backgroundColor: '#3b82f6', 
               animationDelay: '1.2s',
               boxShadow: '0 0 10px #3b82f6, 0 0 20px #3b82f6, 0 0 30px #3b82f6',
               opacity: 0.9
             }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto">
          {/* Hero Content */}
          <div className="animate-slide-up">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
              Events That Grow with{" "}
              <span className="theme-text">Your Ambition</span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
              Unlock powerful tools to manage, track, and scale your events seamlessly. Everything to support your goals
              at every stage of growth.
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-slide-in-left"
            style={{ animationDelay: "0.2s" }}
          >
            <Button
              size="lg"
              className="gradient-theme-glow text-white font-semibold px-8 py-4 text-lg h-auto hover:scale-105 transition-all duration-300"
            >
              Get Started Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary/50 px-8 py-4 text-lg h-auto transition-all duration-300 bg-transparent"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </Button>
          </div>

          {/* Dashboard Preview Card */}
          <div
            className="glass-card p-8 rounded-2xl max-w-4xl mx-auto animate-slide-in-right"
            style={{ animationDelay: "0.4s" }}
          >
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 gradient-theme rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold text-foreground">Good morning, Event Manager</h3>
                  <p className="text-muted-foreground">Here's what's happening with your events today.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="glass p-6 rounded-xl text-left">
                <div className="text-3xl font-bold text-foreground mb-2">$689,372.00</div>
                <div className="text-sm text-muted-foreground mb-4">Total Revenue</div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 gradient-theme rounded"></div>
                  <span className="text-sm text-muted-foreground">+12.5% from last month</span>
                </div>
              </div>

              <div className="glass p-6 rounded-xl text-left">
                <div className="text-3xl font-bold text-primary mb-2">$950</div>
                <div className="text-sm text-muted-foreground mb-4">Avg Ticket Price</div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="gradient-theme h-2 rounded-full" style={{ width: "75%" }}></div>
                </div>
              </div>

              <div className="glass p-6 rounded-xl text-left">
                <div className="text-3xl font-bold text-foreground mb-2">$700</div>
                <div className="text-sm text-muted-foreground mb-4">This Month</div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-green-400">↗ +8.2%</span>
                  <span className="text-sm text-muted-foreground">vs last month</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="gradient-theme-glow text-white flex-1">
                <Calendar className="w-4 h-4 mr-2" />
                Create Event
              </Button>
              <Button variant="outline" className="border-primary/30 hover:bg-primary/10 flex-1 bg-transparent">
                <Search className="w-4 h-4 mr-2" />
                Browse Events
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
