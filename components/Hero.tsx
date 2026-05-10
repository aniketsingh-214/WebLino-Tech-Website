'use client'

import { ArrowRight, Play, CheckCircle, Star } from 'lucide-react'

const badges = [
  '500+ Projects Delivered',
  'ISO Certified',
  '24/7 Support',
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden mesh-bg noise"
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-500/10 blur-[120px] orb1 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent-500/10 blur-[100px] orb2 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-600/5 blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="flex flex-col gap-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 glass-blue px-4 py-2 rounded-full w-fit">
              <Star className="w-4 h-4 text-accent-400 fill-accent-400" />
              <span className="text-sm font-medium text-primary-300">
                #1 Rated Software Agency in India
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="font-display font-extrabold text-5xl lg:text-7xl leading-[1.05] tracking-tight">
                <span className="gradient-text-white">Transform Your</span>
                <br />
                <span className="gradient-text">Business</span>
                <br />
                <span className="gradient-text-white">Digitally.</span>
              </h1>
            </div>

            {/* Subtext */}
            <p className="text-white/60 text-lg leading-relaxed max-w-lg font-body">
              Weblino crafts powerful software solutions that take your business online — from stunning websites and mobile apps to enterprise systems and cloud platforms. We build the digital future you deserve.
            </p>

            {/* Feature checks */}
            <div className="flex flex-col gap-3">
              {[
                'Custom Web & Mobile Development',
                'Cloud Infrastructure & DevOps',
                'E-Commerce & Business Automation',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <span className="text-white/70 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="btn-primary flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white text-base"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#services"
                className="btn-outline flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white/80 text-base"
              >
                <div className="w-8 h-8 bg-primary-500/20 rounded-full flex items-center justify-center">
                  <Play className="w-3 h-3 text-primary-400 fill-primary-400 ml-0.5" />
                </div>
                Explore Services
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              {badges.map((badge) => (
                <div key={badge} className="glass px-3 py-1.5 rounded-full text-xs text-white/50 font-medium">
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual */}
          <div className="relative">
            {/* Main image card */}
            <div className="image-frame relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Team working on software solutions"
                className="w-full h-[520px] object-cover rounded-3xl"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent rounded-3xl" />
            </div>

            {/* Floating card - Stats */}
            <div className="absolute -bottom-8 -left-8 glass gradient-border rounded-2xl p-5 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🚀</span>
                </div>
                <div>
                  <div className="text-2xl font-display font-bold gradient-text">500+</div>
                  <div className="text-xs text-white/50">Projects Delivered</div>
                </div>
              </div>
            </div>

            {/* Floating card - Rating */}
            <div className="absolute -top-6 -right-6 glass gradient-border rounded-2xl p-4 shadow-2xl">
              <div className="flex items-center gap-2 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent-400 fill-accent-400" />
                ))}
              </div>
              <div className="text-sm font-semibold">4.9 / 5.0 Rating</div>
              <div className="text-xs text-white/50">200+ client reviews</div>
            </div>

            {/* Decorative ring */}
            <div className="absolute -inset-4 border border-primary-500/10 rounded-[2rem] pointer-events-none" />
            <div className="absolute -inset-8 border border-primary-500/5 rounded-[2.5rem] pointer-events-none" />
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-20 gradient-divider" />
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: '500+', label: 'Projects Delivered', icon: '🚀' },
            { value: '200+', label: 'Happy Clients', icon: '😊' },
            { value: '8+', label: 'Years Experience', icon: '⭐' },
            { value: '50+', label: 'Expert Team', icon: '👥' },
          ].map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="stat-number">{stat.value}</div>
              <div className="text-sm text-white/40 mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
