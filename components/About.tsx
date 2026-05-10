import { Award, Users, Globe, TrendingUp } from 'lucide-react'

const highlights = [
  { icon: Award, label: 'Industry Awards', value: '15+' },
  { icon: Users, label: 'Team Members', value: '50+' },
  { icon: Globe, label: 'Countries Served', value: '12+' },
  { icon: TrendingUp, label: 'Revenue Growth', value: '3x avg' },
]

const techStack = [
  'React', 'Next.js', 'Node.js', 'Python', 'Laravel',
  'Flutter', 'React Native', 'AWS', 'Azure', 'PostgreSQL',
  'MongoDB', 'Docker', 'Kubernetes', 'GraphQL', 'Figma',
]

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark-800" />
      <div className="absolute top-0 left-0 right-0 h-px gradient-divider" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-primary-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-accent-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left — Visuals */}
          <div className="relative">
            {/* Main image */}
            <div className="image-frame">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80"
                alt="Weblino team collaborating"
                className="w-full h-[480px] object-cover rounded-3xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent rounded-3xl" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 glass-blue rounded-2xl p-5 gradient-border">
              <div className="text-3xl font-display font-extrabold gradient-text mb-1">8+</div>
              <div className="text-sm text-white/60 font-medium">Years of Excellence</div>
              <div className="text-xs text-white/30 mt-1">Since 2016</div>
            </div>

            {/* Grid of highlights */}
            <div className="absolute -left-6 top-1/2 -translate-y-1/2 grid grid-cols-2 gap-3">
              {highlights.map((h) => {
                const Icon = h.icon
                return (
                  <div key={h.label} className="glass rounded-xl p-3 text-center w-24">
                    <Icon className="w-5 h-5 text-primary-400 mx-auto mb-1" />
                    <div className="text-lg font-display font-bold gradient-text">{h.value}</div>
                    <div className="text-[10px] text-white/40 leading-tight">{h.label}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right — Content */}
          <div className="flex flex-col gap-8">
            <div>
              <div className="inline-flex items-center gap-2 glass-blue px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-primary-300">About Weblino</span>
              </div>
              <h2 className="font-display font-extrabold text-4xl lg:text-5xl leading-tight mb-6 tracking-tight">
                <span className="gradient-text-white">We Build Digital</span>
                <br />
                <span className="gradient-text">Bridges to Success</span>
              </h2>
              <p className="text-white/60 text-base leading-relaxed mb-4">
                Weblino is a full-service software company dedicated to helping businesses of all sizes establish and grow their digital presence. Founded with the vision of making cutting-edge technology accessible to every entrepreneur, we've helped 500+ businesses transform their operations and reach new markets.
              </p>
              <p className="text-white/50 text-base leading-relaxed">
                Our team of 50+ engineers, designers, and strategists work collaboratively to deliver solutions that don't just look great — they drive real business results. From Rajasthan to global markets, we've been the trusted technology partner for startups, SMEs, and enterprises alike.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-blue rounded-2xl p-5">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="font-display font-bold text-white mb-2">Our Mission</h4>
                <p className="text-white/50 text-sm">
                  Empower every business with world-class digital solutions that are affordable and effective.
                </p>
              </div>
              <div className="glass rounded-2xl p-5 border border-accent-500/20">
                <div className="text-2xl mb-2">🔭</div>
                <h4 className="font-display font-bold text-white mb-2">Our Vision</h4>
                <p className="text-white/50 text-sm">
                  To be India's most trusted software partner for digital transformation journeys.
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-4">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="glass px-3 py-1.5 rounded-lg text-xs font-medium text-white/60 border border-white/5 hover:border-primary-500/30 hover:text-primary-300 transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
