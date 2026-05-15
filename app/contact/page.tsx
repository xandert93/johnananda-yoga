"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Mail, MapPin, Instagram, Send, CheckCircle } from "lucide-react"

function ContactForm() {
  const searchParams = useSearchParams()
  const isRetreatEnquiry = searchParams.get("retreat") === "true"
  
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: isRetreatEnquiry ? "retreat-booking" : "",
    message: "",
  })

  useEffect(() => {
    if (isRetreatEnquiry) {
      setFormData(prev => ({ ...prev, subject: "retreat-booking" }))
    }
  }, [isRetreatEnquiry])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real implementation, this would send the form data to a server
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-light mb-4">Thank you!</h3>
        <p className="text-muted-foreground">
          {formData.subject === "retreat-booking" 
            ? "Your retreat enquiry has been received. I'll be in touch shortly with availability and booking details."
            : "Your message has been sent. I'll get back to you as soon as possible."
          }
        </p>
      </div>
    )
  }

  return (
    <>
      <h3 className="text-2xl font-light mb-2">
        {isRetreatEnquiry ? "Retreat Booking Enquiry" : "Send a message"}
      </h3>
      {isRetreatEnquiry && (
        <p className="text-muted-foreground text-sm mb-6">
          Fill out the form below and I&apos;ll get back to you with retreat details and how to secure your spot with a deposit.
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium mb-2">
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            required
            value={formData.subject}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors"
          >
            <option value="">Select a subject</option>
            <option value="group-classes">Group Classes</option>
            <option value="private-lessons">Private Lessons</option>
            <option value="retreat-booking">Retreat Booking</option>
            <option value="corporate">Corporate Sessions</option>
            <option value="other">Other Enquiry</option>
          </select>
        </div>

        {formData.subject === "retreat-booking" && (
          <div>
            <label htmlFor="retreat" className="block text-sm font-medium mb-2">
              Which retreat are you interested in?
            </label>
            <select
              id="retreat"
              name="retreat"
              className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors"
            >
              <option value="">Select a retreat</option>
              <option value="summer-2026">Summer Wellness Retreat - 14-16 August 2026</option>
              <option value="autumn-2026">Autumn Restoration Retreat - 23-25 October 2026</option>
              <option value="future">Future retreats (add me to the mailing list)</option>
            </select>
          </div>
        )}

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:outline-none transition-colors resize-none"
            placeholder={
              formData.subject === "retreat-booking"
                ? "Let me know any questions you have about the retreat, dietary requirements, or anything else..."
                : "Tell me about your yoga goals or ask any questions..."
            }
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
        >
          {formData.subject === "retreat-booking" ? "Submit Retreat Enquiry" : "Send Message"}
          <Send className="w-4 h-4" />
        </button>
      </form>
    </>
  )
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">Contact</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight">
            Get in <span className="italic">touch</span>
          </h1>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-8">
                Let&apos;s start your yoga journey
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-12">
                Whether you&apos;re interested in joining a group class, booking a private session, 
                reserving a retreat spot, or simply have questions about yoga, I&apos;d love to hear from you.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <a 
                      href="mailto:hello@johnanandayoga.com" 
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      hello@johnanandayoga.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Location</h3>
                    <p className="text-muted-foreground">
                      Raynes Park, Wimbledon<br />
                      London, UK
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Instagram</h3>
                    <a 
                      href="https://instagram.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      @johnanandayoga
                    </a>
                  </div>
                </div>
              </div>

              {/* Class Locations */}
              <div className="mt-12 pt-12 border-t border-border">
                <h3 className="font-medium mb-6">Class Locations</h3>
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div>
                    <p className="font-medium text-foreground">St Saviour&apos;s Church Hall</p>
                    <p>Grand Drive, Raynes Park, London, SW20 9DY</p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">St James Church Hall</p>
                    <p>Martin Way, Wimbledon Chase/Merton Park, London, SM4 4AR</p>
                  </div>
                </div>
              </div>

              {/* Pricing Quick Reference */}
              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="font-medium mb-4">Quick Pricing Reference</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Group class (drop-in)</span>
                    <span className="font-medium">£15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Block of 5 classes</span>
                    <span className="font-medium">£55</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Block of 10 classes</span>
                    <span className="font-medium">£100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Private lessons from</span>
                    <span className="font-medium">£50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Retreat deposit</span>
                    <span className="font-medium">£100</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card border border-border p-8 md:p-12">
              <Suspense fallback={<div className="animate-pulse h-96 bg-secondary/50" />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-card">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">FAQ</p>
            <h2 className="text-4xl md:text-5xl font-light">Common Questions</h2>
          </div>
          <div className="space-y-8">
            <div className="border-b border-border pb-8">
              <h3 className="text-lg font-medium mb-3">Do I need to be flexible to start yoga?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Absolutely not! Flexibility is something you develop through practice, not a prerequisite. 
                My classes are designed for all levels, and I provide modifications for every pose.
              </p>
            </div>
            <div className="border-b border-border pb-8">
              <h3 className="text-lg font-medium mb-3">What should I bring to class?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Wear comfortable clothing that allows you to move freely. Bring a yoga mat if you have one, 
                though some are available at the venues. A small towel and water bottle are also recommended.
              </p>
            </div>
            <div className="border-b border-border pb-8">
              <h3 className="text-lg font-medium mb-3">How do I book a retreat?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Send me an enquiry using the form above or email me directly. Once I confirm availability, 
                you can secure your spot with a £100 deposit. The remaining balance is due 4 weeks before the retreat.
              </p>
            </div>
            <div className="border-b border-border pb-8">
              <h3 className="text-lg font-medium mb-3">How do I book a private session?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Simply send me a message using the contact form above or email me directly. We&apos;ll discuss 
                your goals, availability, and preferred location to arrange a session that works for you.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-3">Can I try a class before committing?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Yes! You&apos;re welcome to attend a single class to see if it&apos;s right for you. 
                There&apos;s no commitment required, and I encourage you to come and experience 
                the practice firsthand.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
