"use client"

import { useState } from "react"
import { Mail, ArrowRight, Check } from "lucide-react"

export function NewsletterSignup() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setStatus("success")
    setEmail("")
  }

  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-primary-foreground/10 rounded-full">
          <Mail className="w-8 h-8" />
        </div>
        <h2 className="text-4xl md:text-5xl font-light mb-4">Stay connected</h2>
        <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
          Subscribe to receive updates on classes, retreats, and yoga tips delivered to your inbox.
        </p>
        
        {status === "success" ? (
          <div className="flex items-center justify-center gap-3 text-lg">
            <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <span>Thank you for subscribing!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-4 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground/40 transition-colors"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors disabled:opacity-50"
            >
              {status === "loading" ? "Subscribing..." : "Subscribe"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
        
        <p className="text-primary-foreground/50 text-sm mt-6">
          No spam, unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
