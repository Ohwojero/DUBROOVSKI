"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react"

interface ContactFormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="grid md:grid-cols-2 gap-12">
      {/* Contact Info */}
      <div className="space-y-8">
        <div>
          <h2 className="subheading-luxury text-foreground mb-6">Get in Touch</h2>
          <p className="text-muted-foreground mb-8">
            Have questions about our products or services? We&apos;d love to hear from you. Contact us anytime.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="space-y-6">
          {/* Email */}
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">Email</h3>
              <a
                href="mailto:hello@dubroovski.com"
                className="text-secondary hover:text-secondary/80 transition-colors"
              >
                hello@dubroovski.com
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">Phone</h3>
              <a href="tel:+1234567890" className="text-secondary hover:text-secondary/80 transition-colors">
                +1 (555) 123-4567
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">Address</h3>
              <p className="text-muted-foreground">
                123 Luxury Lane
                <br />
                New York, NY 10001
                <br />
                United States
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground transition-all"
            placeholder="Your name"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground transition-all"
            placeholder="your@email.com"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground transition-all"
            placeholder="+1 (555) 000-0000"
          />
        </div>

        {/* Subject */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground transition-all"
            placeholder="How can we help?"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground transition-all resize-none"
            placeholder="Your message here..."
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full px-8 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg bg-primary text-primary-foreground hover:bg-opacity-90 flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          Send Message
        </button>

        {/* Success Message */}
        {submitted && (
          <div className="flex items-center gap-2 p-4 bg-secondary/10 border border-secondary rounded-lg text-secondary animate-fade-up">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>Thank you! We&apos;ll get back to you soon.</span>
          </div>
        )}
      </form>
    </div>
  )
}
