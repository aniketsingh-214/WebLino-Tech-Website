'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Call Us',
    values: ['9079629797', '85549 47633'],
    href: 'tel:9079629797',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },
  {
    icon: Mail,
    label: 'Email Us',
    values: ['Weblino@proton.me'],
    href: 'mailto:Weblino@proton.me',
    color: 'text-primary-400',
    bg: 'bg-primary-500/10',
    border: 'border-primary-500/20',
  },
  {
    icon: MapPin,
    label: 'Our Location',
    values: ['India — Serving clients globally'],
    href: '#',
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
    border: 'border-accent-500/20',
  },
]

const services = [
  'Web Development',
  'Mobile App',
  'E-Commerce',
  'Cloud & DevOps',
  'Custom Software',
  'UI/UX Design',
  'Business Analytics',
  'Cybersecurity',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', service: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setTimeout(() => setSubmitted(true), 500)
  }

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute top-0 left-0 right-0 h-px gradient-divider" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 glass-blue px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary-300">Get In Touch</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl lg:text-6xl mb-6 tracking-tight">
            <span className="gradient-text-white">Let's Build</span>
            <br />
            <span className="gradient-text">Something Amazing</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Tell us about your project and we'll get back to you within 24 hours with a free consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {contactInfo.map((info) => {
              const Icon = info.icon
              return (
                <a
                  key={info.label}
                  href={info.href}
                  className={`glass rounded-2xl p-6 border ${info.border} group hover:-translate-y-1 transition-all duration-300 flex items-start gap-4`}
                >
                  <div className={`w-12 h-12 ${info.bg} border ${info.border} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${info.color}`} />
                  </div>
                  <div>
                    <div className="text-sm text-white/40 mb-1 font-medium">{info.label}</div>
                    {info.values.map((v) => (
                      <div key={v} className={`font-semibold ${info.color} group-hover:underline`}>{v}</div>
                    ))}
                  </div>
                </a>
              )
            })}

            {/* Quick contact hours */}
            <div className="glass rounded-2xl p-6 border border-white/5">
              <h4 className="font-display font-bold text-white mb-4">Business Hours</h4>
              <div className="flex flex-col gap-2">
                {[
                  { day: 'Mon – Fri', time: '9:00 AM – 7:00 PM' },
                  { day: 'Saturday', time: '10:00 AM – 5:00 PM' },
                  { day: 'Sunday', time: 'Emergency Only' },
                ].map((h) => (
                  <div key={h.day} className="flex justify-between text-sm">
                    <span className="text-white/50">{h.day}</span>
                    <span className="text-white/80 font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm font-medium">Available Now — Reply within 1hr</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="glass rounded-3xl p-8 border border-white/5">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-3">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-white/50 max-w-sm">
                    Thank you for reaching out. Our team will contact you within 24 hours.
                  </p>
                  <div className="mt-4 flex gap-4">
                    <a href="tel:9079629797" className="btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold text-white">
                      Call Now
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-outline px-6 py-2.5 rounded-xl text-sm font-semibold text-primary-400"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <h3 className="font-display font-bold text-xl text-white mb-2">
                    Start Your Free Consultation
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs text-white/40 font-medium mb-2 block">Full Name *</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-primary-500/50 focus:bg-primary-500/5 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 font-medium mb-2 block">Email Address *</label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@company.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-primary-500/50 focus:bg-primary-500/5 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 font-medium mb-2 block">Phone Number</label>
                      <input
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-primary-500/50 focus:bg-primary-500/5 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/40 font-medium mb-2 block">Company Name</label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-primary-500/50 focus:bg-primary-500/5 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-white/40 font-medium mb-2 block">Service Required</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:bg-primary-500/5 transition-all appearance-none"
                    >
                      <option value="" className="bg-dark-800 text-white/50">Select a service...</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-dark-800 text-white">{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-white/40 font-medium mb-2 block">Project Details *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Tell us about your project, goals, timeline, and budget..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-primary-500/50 focus:bg-primary-500/5 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white text-base w-full"
                  >
                    Send Message <Send className="w-5 h-5" />
                  </button>

                  <p className="text-center text-xs text-white/30">
                    Free consultation · No commitment · Response within 24 hours
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
