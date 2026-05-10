import {
  Globe, Smartphone, Cloud, ShoppingCart,
  Shield, BarChart3, Code, Layers,
  ArrowRight
} from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    desc: 'High-performance, scalable websites and web applications built with the latest technologies like Next.js, React, and Node.js.',
    tags: ['Next.js', 'React', 'Node.js'],
    color: 'from-blue-500 to-cyan-500',
    bg: 'rgba(59, 130, 246, 0.08)',
    border: 'rgba(59, 130, 246, 0.2)',
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&q=80',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Cross-platform iOS & Android apps with native performance, beautiful design, and seamless user experiences.',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
    color: 'from-purple-500 to-pink-500',
    bg: 'rgba(168, 85, 247, 0.08)',
    border: 'rgba(168, 85, 247, 0.2)',
    img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    desc: 'End-to-end online store setup with payment gateway integration, inventory management, and marketing tools.',
    tags: ['Shopify', 'WooCommerce', 'Payment Gateway'],
    color: 'from-green-500 to-emerald-500',
    bg: 'rgba(34, 197, 94, 0.08)',
    border: 'rgba(34, 197, 94, 0.2)',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    desc: 'Cloud migration, infrastructure setup, CI/CD pipelines, and 24/7 monitoring to keep your systems running flawlessly.',
    tags: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
    color: 'from-orange-500 to-red-500',
    bg: 'rgba(249, 115, 22, 0.08)',
    border: 'rgba(249, 115, 22, 0.2)',
    img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&q=80',
  },
  {
    icon: BarChart3,
    title: 'Business Analytics',
    desc: 'Data-driven dashboards and analytics platforms that turn your raw data into actionable business intelligence.',
    tags: ['Power BI', 'Tableau', 'Data Analytics'],
    color: 'from-yellow-500 to-orange-500',
    bg: 'rgba(234, 179, 8, 0.08)',
    border: 'rgba(234, 179, 8, 0.2)',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80',
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    desc: 'Comprehensive security audits, penetration testing, and implementation of robust security frameworks to protect your data.',
    tags: ['Security Audit', 'VAPT', 'Compliance'],
    color: 'from-teal-500 to-cyan-500',
    bg: 'rgba(20, 184, 166, 0.08)',
    border: 'rgba(20, 184, 166, 0.2)',
    img: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&q=80',
  },
  {
    icon: Code,
    title: 'Custom Software',
    desc: 'Tailor-made ERP, CRM, and enterprise software solutions designed to match your unique business workflows.',
    tags: ['ERP', 'CRM', 'Enterprise'],
    color: 'from-indigo-500 to-blue-500',
    bg: 'rgba(99, 102, 241, 0.08)',
    border: 'rgba(99, 102, 241, 0.2)',
    img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80',
  },
  {
    icon: Layers,
    title: 'UI/UX Design',
    desc: 'User-centric design that combines aesthetics with usability — wireframes, prototypes, and pixel-perfect interfaces.',
    tags: ['Figma', 'Prototyping', 'User Research'],
    color: 'from-rose-500 to-pink-500',
    bg: 'rgba(244, 63, 94, 0.08)',
    border: 'rgba(244, 63, 94, 0.2)',
    img: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&q=80',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-800" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px gradient-divider" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 glass-blue px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary-300">Our Services</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl lg:text-6xl mb-6 tracking-tight">
            <span className="gradient-text-white">Everything Your</span>
            <br />
            <span className="gradient-text">Business Needs</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            From concept to deployment, we offer a full spectrum of digital services
            that power modern businesses and drive measurable growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="card-hover glass rounded-2xl overflow-hidden border border-white/5 group cursor-pointer"
                style={{
                  background: service.bg,
                  borderColor: service.border,
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                {/* Image */}
                <div className="h-40 relative overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(180deg, transparent 0%, ${service.bg} 100%)`,
                    }}
                  />
                  {/* Icon */}
                  <div
                    className={`absolute top-3 right-3 w-10 h-10 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-primary-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">
                    {service.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-md font-medium"
                        style={{
                          background: service.bg,
                          color: 'rgba(255,255,255,0.6)',
                          border: `1px solid ${service.border}`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 text-primary-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white"
          >
            Discuss Your Project <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
