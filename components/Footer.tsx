import { Zap, Phone, Mail, MapPin, ArrowRight } from 'lucide-react'

const footerLinks = {
  Services: [
    'Web Development',
    'Mobile Apps',
    'E-Commerce',
    'Cloud & DevOps',
    'Custom Software',
    'UI/UX Design',
  ],
  Products: [
    'WebLaunch Pro',
    'StoreKit',
    'EnterpriseOS',
    'Analytics Suite',
    'CRM Platform',
  ],
  Company: [
    'About Us',
    'Our Team',
    'Careers',
    'Blog & Insights',
    'Case Studies',
    'Contact Us',
  ],
}

export default function Footer() {
  return (
    <footer className="relative bg-dark-900 border-t border-white/5">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-8">
        {/* Main footer grid */}
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-6">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-accent-500 rounded-xl opacity-80" />
                <Zap className="relative w-5 h-5 text-white" fill="white" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">
                Web<span className="gradient-text">lino</span>
              </span>
            </div>

            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-8">
              Transforming businesses through cutting-edge software solutions. We build the digital infrastructure that powers your growth.
            </p>

            {/* Contact details */}
            <div className="flex flex-col gap-3">
              <a href="tel:9079629797" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary-400 transition-colors group">
                <Phone className="w-4 h-4 text-primary-500 group-hover:text-primary-400" />
                9079629797
              </a>
              <a href="tel:8554947633" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary-400 transition-colors group">
                <Phone className="w-4 h-4 text-primary-500 group-hover:text-primary-400" />
                85549 47633
              </a>
              <a href="mailto:Weblino@proton.me" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary-400 transition-colors group">
                <Mail className="w-4 h-4 text-primary-500 group-hover:text-primary-400" />
                Weblino@proton.me
              </a>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <MapPin className="w-4 h-4 text-primary-500" />
                India — Serving globally
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-bold text-white mb-6">{category}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/40 hover:text-primary-400 transition-colors flex items-center gap-1 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="glass rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-center gap-6 justify-between border border-primary-500/10">
          <div>
            <h4 className="font-display font-bold text-white mb-1">Stay ahead with digital insights</h4>
            <p className="text-white/40 text-sm">Get our monthly newsletter on tech trends & business growth tips.</p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 sm:w-64 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-primary-500/40"
            />
            <button className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold text-white flex-shrink-0">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gradient-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/25">
          <div>
            © {new Date().getFullYear()} Weblino. All rights reserved. Crafted with ❤️ in India.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/50 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/50 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/50 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
