import Link from "next/link"
import { Instagram, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Johnananda</h3>
            <p className="text-primary-foreground/70 leading-relaxed">
              Discover the transformative power of yoga. Join me on the mat to revitalise your body and mind.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4 font-medium">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/classes" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Classes
                </Link>
              </li>
              <li>
                <Link href="/retreats" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Retreats
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4 font-medium">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Raynes Park, Wimbledon, London</span>
              </li>
              <li>
                <a 
                  href="mailto:hello@johnanandayoga.com" 
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>hello@johnanandayoga.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Instagram className="w-4 h-4 shrink-0" />
                  <span>@johnanandayoga</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Johnananda Yoga. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
