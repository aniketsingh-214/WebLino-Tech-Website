const steps = [
  {
    num: '01',
    icon: '💡',
    title: 'Discovery & Strategy',
    desc: 'We begin with a deep-dive into your business goals, target audience, and competitive landscape to craft a tailored digital strategy.',
    duration: '1–2 Days',
  },
  {
    num: '02',
    icon: '🎨',
    title: 'Design & Prototyping',
    desc: 'Our designers create stunning wireframes and interactive prototypes that bring your vision to life before a single line of code is written.',
    duration: '3–5 Days',
  },
  {
    num: '03',
    icon: '⚙️',
    title: 'Development & Build',
    desc: 'Our engineering team builds your solution using modern, scalable technologies with clean code, robust testing, and best practices.',
    duration: '2–8 Weeks',
  },
  {
    num: '04',
    icon: '🚀',
    title: 'Launch & Growth',
    desc: 'We deploy your product, monitor performance, and provide ongoing support to ensure continuous growth and optimization.',
    duration: 'Ongoing',
  },
]

export default function Process() {
  return (
    <section id="process" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute top-0 left-0 right-0 h-px gradient-divider" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 glass-blue px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary-300">How We Work</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl lg:text-6xl mb-6 tracking-tight">
            <span className="gradient-text-white">Our Proven</span>
            <br />
            <span className="gradient-text">4-Step Process</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            A structured, transparent process that delivers on time, on budget,
            and always beyond expectations.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative group">
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(50%+56px)] w-[calc(100%-112px+24px)] h-px">
                  <div className="h-full bg-gradient-to-r from-primary-500/40 to-primary-500/10" />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary-500/30 rounded-full" />
                </div>
              )}

              <div className="glass rounded-3xl p-6 border border-white/5 group-hover:border-primary-500/20 transition-all duration-400 h-full flex flex-col">
                {/* Step number + icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="relative w-14 h-14 flex items-center justify-center">
                    <div className="absolute inset-0 bg-primary-500/10 rounded-2xl group-hover:bg-primary-500/20 transition-colors" />
                    <div className="absolute inset-0 border border-primary-500/20 rounded-2xl group-hover:border-primary-500/40 transition-colors" />
                    <span className="text-2xl relative z-10">{step.icon}</span>
                  </div>
                  <span className="font-display font-extrabold text-5xl text-white/5 group-hover:text-white/10 transition-colors select-none">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-3 group-hover:text-primary-300 transition-colors">
                  {step.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed flex-1">
                  {step.desc}
                </p>

                {/* Duration badge */}
                <div className="mt-6 inline-flex items-center gap-2 glass-blue px-3 py-1.5 rounded-full w-fit">
                  <div className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                  <span className="text-xs text-primary-300 font-medium">{step.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&q=80"
              alt="Team working"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-dark-800/80 to-dark-900/90" />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 p-10 lg:p-14">
            <div>
              <h3 className="font-display font-extrabold text-3xl lg:text-4xl text-white mb-3">
                Ready to Start Your Journey?
              </h3>
              <p className="text-white/60 text-base max-w-lg">
                Let's discuss your project over a free consultation call. No commitment, just ideas.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <a
                href="tel:9079629797"
                className="btn-primary px-8 py-4 rounded-2xl font-semibold text-white text-center"
              >
                📞 Call: 9079629797
              </a>
              <a
                href="#contact"
                className="btn-outline px-8 py-4 rounded-2xl font-semibold text-primary-400 text-center"
              >
                Send a Message
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
