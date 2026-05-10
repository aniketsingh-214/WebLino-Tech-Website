import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rakesh Sharma',
    role: 'CEO, TechVenture India',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    rating: 5,
    text: 'Weblino completely transformed our business. They built our e-commerce platform from scratch and within 3 months our online sales doubled. Their team is responsive, professional, and truly expert.',
    project: 'E-Commerce Platform',
  },
  {
    name: 'Priya Mehta',
    role: 'Founder, StyleHive',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9e77f40?w=100&q=80',
    rating: 5,
    text: 'We needed a mobile app fast, and Weblino delivered in just 6 weeks. The app is beautiful, fast, and our customers love it. Can\'t recommend them enough!',
    project: 'Mobile App Development',
  },
  {
    name: 'Anil Gupta',
    role: 'Director, GuptaLogistics',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80',
    rating: 5,
    text: 'The custom ERP they built for us handles 1000+ orders daily without a glitch. Their support team is always available. Best investment we\'ve made in tech.',
    project: 'Custom ERP System',
  },
  {
    name: 'Sunita Patel',
    role: 'MD, PatelClinics',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    rating: 5,
    text: 'Weblino digitised our entire clinic management system. Patient bookings, records, billing — all online now. Our staff efficiency improved by 60%.',
    project: 'Healthcare Management System',
  },
  {
    name: 'Vikram Singh',
    role: 'Co-Founder, EduReach',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    rating: 5,
    text: 'Our ed-tech platform serves 10,000+ students thanks to Weblino\'s robust cloud infrastructure. They understood our vision and built exactly what we needed.',
    project: 'EdTech Platform',
  },
  {
    name: 'Deepa Nair',
    role: 'CMO, FreshBazaar',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80',
    rating: 5,
    text: 'From a basic website to a full hyperlocal delivery platform in 8 weeks — that\'s Weblino for you. Creative, fast, and always on time.',
    project: 'Delivery Platform',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark-800" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px gradient-divider" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 glass-blue px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary-300">Client Stories</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl lg:text-6xl mb-6 tracking-tight">
            <span className="gradient-text-white">Trusted by</span>
            <br />
            <span className="gradient-text">200+ Businesses</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Don't just take our word for it — hear directly from the businesses we've helped grow.
          </p>
          {/* Star Rating Summary */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-accent-400 fill-accent-400" />
            ))}
            <span className="ml-2 text-white font-display font-bold text-xl">4.9</span>
            <span className="text-white/40 text-sm">/ 5.0 average rating</span>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="glass rounded-3xl p-6 border border-white/5 card-hover flex flex-col gap-4"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary-500/40" />

              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-accent-400 fill-accent-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/65 text-sm leading-relaxed flex-1">
                "{t.text}"
              </p>

              {/* Project badge */}
              <div className="inline-flex items-center gap-2 glass-blue px-3 py-1 rounded-full w-fit">
                <span className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                <span className="text-xs text-primary-300">{t.project}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
