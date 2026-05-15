import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { NewsletterSignup } from "@/components/newsletter-signup"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Star, ExternalLink } from "lucide-react"

export const metadata = {
  title: "Testimonials | Johnananda Yoga",
  description: "Read what students say about their experience with Johnananda Yoga classes.",
}

const testimonials = [
  {
    name: "Eugenia Keil",
    source: "Google Review",
    text: "I've been going to John's Thursday classes for about 6 months now. We are a nice bunch of people, some are advanced yogis, others beginners (like me). John makes it accessible and enjoyable for everyone. He gives variations on each difficult pose so everyone feels they've achieved something according to their fitness level. I feel relaxed and in a good mood when I leave John's class and I always look forward to the next one. It's a great class! Come and see for yourself.",
    highlight: "John makes it accessible and enjoyable for everyone",
    rating: 5,
  },
  {
    name: "Anne Daly",
    source: "Google Review",
    text: "I started attending John's yoga classes about 10 months ago. Back then, I attended one and sometimes two classes a week, but now I attend all three most weeks. John is a fantastic yoga teacher. He's able to facilitate the class so it's suitable for beginners and more advanced yogis, and he explains all the poses thoroughly, as well as advises on modifications to suit all abilities. I've learnt so much about yoga in this time, and my practice has improved considerably. From a physical perspective, I've seen improvements in my strength, flexibility, and balance – which I had big challenges with. Additionally, yoga is a very mindful exercise – essentially, it's hard to think about anything else whilst practicing it, so as a result, I find it excellent for stress management and resilience. If you're thinking about taking up a yoga practice, I cannot recommend John's classes enough.",
    highlight: "John is a fantastic yoga teacher",
    rating: 5,
  },
  {
    name: "Thomas Theakston",
    source: "Google Review",
    text: "I have been attending John's classes for little over 11 months now, and they are exactly what I need to either start a Saturday, or finish on a Wednesday or Thursday. John is a very experienced instructor, who explains and demonstrates every pose with clarity. John also demonstrates adjustments for individuals who may not be able to perform the pose in full; ensuring everyone feels included and that they can participate. I highly recommend these classes no matter what level you are at.",
    highlight: "John is a very experienced instructor",
    rating: 5,
  },
]

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">Testimonials</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight">
            What students <span className="italic">say</span>
          </h1>
        </div>
      </section>

      {/* Google Rating Banner */}
      <section className="py-12 bg-foreground text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 fill-accent text-accent" />
                ))}
              </div>
              <div>
                <p className="text-2xl font-light">5.0 Rating</p>
                <p className="text-primary-foreground/60 text-sm">Based on Google Reviews</p>
              </div>
            </div>
            <a
              href="https://www.google.com/maps/place/Johnananda+Yoga"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors text-sm uppercase tracking-wider"
            >
              View on Google
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="space-y-16">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.name} 
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className={`lg:col-span-4 ${index % 2 === 1 ? 'lg:col-start-9' : ''}`}>
                  <div className="bg-primary text-primary-foreground p-8">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-5xl font-light mb-4">&ldquo;</p>
                    <p className="text-lg font-medium italic leading-relaxed">
                      {testimonial.highlight}
                    </p>
                  </div>
                </div>
                <div className={`lg:col-span-8 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <blockquote className="text-lg leading-relaxed text-muted-foreground mb-6">
                    &ldquo;{testimonial.text}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                      <span className="text-lg font-medium text-primary">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.source}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Section */}
      <section className="py-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-[4/3]">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/488793016_1283178443242335_6377403352985373451_n-zsl9GNvBuPWu3fEguIlOSuM7JFF58j.jpg"
              alt="Outdoor yoga session"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3]">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6606cf_127d126df232478b8bce3e0295d7e264~mv2-0AYIk3xPOYOgB5jRwI9CEbdeqSTdLG.avif"
              alt="Yoga retreat setting"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-8">
              <p className="text-5xl md:text-6xl font-light text-primary mb-2">3</p>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Weekly Classes</p>
            </div>
            <div className="p-8">
              <p className="text-5xl md:text-6xl font-light text-primary mb-2">5.0</p>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Google Rating</p>
            </div>
            <div className="p-8">
              <p className="text-5xl md:text-6xl font-light text-primary mb-2">All</p>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Levels Welcome</p>
            </div>
            <div className="p-8">
              <p className="text-5xl md:text-6xl font-light text-primary mb-2">2+</p>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Retreats Per Year</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Experience</p>
            <h2 className="text-4xl md:text-5xl font-light">What you can expect</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card border border-border p-6 text-center">
              <p className="font-medium mb-2">Welcoming Atmosphere</p>
              <p className="text-sm text-muted-foreground">A friendly community where everyone feels included</p>
            </div>
            <div className="bg-card border border-border p-6 text-center">
              <p className="font-medium mb-2">Clear Instruction</p>
              <p className="text-sm text-muted-foreground">Every pose explained and demonstrated thoroughly</p>
            </div>
            <div className="bg-card border border-border p-6 text-center">
              <p className="font-medium mb-2">Adaptable Practice</p>
              <p className="text-sm text-muted-foreground">Modifications offered for all ability levels</p>
            </div>
            <div className="bg-card border border-border p-6 text-center">
              <p className="font-medium mb-2">Real Results</p>
              <p className="text-sm text-muted-foreground">Improved strength, flexibility, and mental clarity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSignup />

      {/* CTA */}
      <section className="py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">Experience it yourself</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Join the community and discover why students keep coming back.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/classes"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
            >
              View Classes
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-foreground/20 px-8 py-4 text-sm uppercase tracking-wider hover:bg-foreground/5 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
