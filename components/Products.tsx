import { ArrowRight, Check } from 'lucide-react'

const products = [
  {
    name: 'WebLaunch Pro',
    tagline: 'Your Business Online in 7 Days',
    description:
      'A complete website launch package — from design to deployment. Perfect for startups and SMEs looking to establish their digital presence fast.',
    features: [
      '5-page responsive website',
      'SEO optimisation & analytics',
      'Contact form & lead capture',
      '1 year hosting included',
      'Google Maps & social integration',
      '3 months free support',
    ],
    price: '₹14,999',
    badge: 'Most Popular',
    img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80',
    gradient: 'from-primary-600 to-primary-800',
    highlight: true,
  },
  {
    name: 'StoreKit',
    tagline: 'Sell Online, Grow Faster',
    description:
      'A full-featured e-commerce solution with inventory management, payment gateways, and marketing automation built right in.',
    features: [
      'Unlimited product listings',
      'Multi-payment gateway support',
      'Inventory & order management',
      'Mobile-first storefront',
      'Email marketing automation',
      'Sales analytics dashboard',
    ],
    price: '₹29,999',
    badge: 'Best for E-Commerce',
    img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80',
    gradient: 'from-emerald-600 to-teal-700',
    highlight: false,
  },
  {
    name: 'EnterpriseOS',
    tagline: 'Full Business Management Suite',
    description:
      'End-to-end enterprise software — ERP, CRM, HR, Finance, and Operations — unified in one intelligent platform tailored to your business.',
    features: [
      'Custom ERP & CRM modules',
      'Role-based access control',
      'Real-time reporting & BI',
      'API integrations & webhooks',
      'Cloud-native architecture',
      'Dedicated account manager',
    ],
    price: 'Custom Pricing',
    badge: 'Enterprise',
    img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80',
    gradient: 'from-purple-600 to-indigo-700',
    highlight: false,
  },
]

export default function Products() {
  return (
    <section id="products" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="absolute top-0 left-0 right-0 h-px gradient-divider" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 glass-blue px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary-300">Our Products</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl lg:text-6xl mb-6 tracking-tight">
            <span className="gradient-text-white">Ready-Made</span>
            <br />
            <span className="gradient-text">Digital Products</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Pre-built, customisable solutions designed to get your business online
            quickly without compromising on quality or features.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className={`relative rounded-3xl overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 ${
                product.highlight
                  ? 'ring-2 ring-primary-500/50 shadow-2xl shadow-primary-500/20'
                  : 'glass border border-white/8'
              }`}
            >
              {product.highlight && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-400 to-transparent" />
              )}

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-b ${product.gradient} opacity-70`} />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="inline-flex items-center gap-2 glass px-3 py-1 rounded-full w-fit mb-3">
                    <span className="text-xs font-semibold text-white/80">{product.badge}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-white">{product.name}</h3>
                  <p className="text-white/70 text-sm mt-1">{product.tagline}</p>
                </div>
              </div>

              {/* Content */}
              <div className={`flex flex-col flex-1 p-6 ${product.highlight ? 'bg-dark-700/80' : 'bg-dark-800/60'}`}>
                <p className="text-white/50 text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Features */}
                <div className="flex flex-col gap-2.5 mb-8 flex-1">
                  {product.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-primary-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary-400" />
                      </div>
                      <span className="text-white/70 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="border-t border-white/10 pt-6">
                  <div className="flex items-end justify-between mb-4">
                    <div>
                      <div className="text-2xl font-display font-bold gradient-text">
                        {product.price}
                      </div>
                      {product.price !== 'Custom Pricing' && (
                        <div className="text-xs text-white/30">one-time setup</div>
                      )}
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${
                      product.highlight
                        ? 'btn-primary text-white'
                        : 'btn-outline text-primary-400'
                    }`}
                  >
                    Get Started <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
