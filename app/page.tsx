import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { ArrowRight, Leaf, Heart, Brain, Star } from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6606cf_127d126df232478b8bce3e0295d7e264~mv2-0AYIk3xPOYOgB5jRwI9CEbdeqSTdLG.avif"
            alt="Yoga class in a beautiful rustic barn with fairy lights"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-24">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/80 mb-6">
            Yoga Classes in Raynes Park & Wimbledon
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8 text-balance text-primary-foreground">
            Revitalise your
            <br />
            <span className="italic">body & mind</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed mb-12">
            Join me on the mat to experience the amazing benefits of yoga — enhancing strength, 
            fitness, flexibility, balance and concentration.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/classes"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
            >
              View Classes
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-primary-foreground/40 text-primary-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-primary-foreground/10 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Our Philosophy</p>
              <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
                Embrace the uniqueness of every individual
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Welcome to our yoga community, where there is no competition — only personal growth 
                and celebration of what each of us can achieve.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Yoga is more than just physical exercise. It encompasses a lifestyle that can enhance 
                our busy London lives, helping us improve our mental health and find calm.
              </p>
            </div>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6606cf_1e6b53fbfc53426dbfa771520d35ca39~mv2-zD4EDo8tGjukiGjvefx0FfAvej5buI.avif"
                alt="John in meditation pose"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Benefits</p>
            <h2 className="text-4xl md:text-5xl font-light">What yoga offers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-card border border-border">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-primary/10 rounded-full">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-medium mb-4">Physical Wellness</h3>
              <p className="text-muted-foreground leading-relaxed">
                Build strength, flexibility, balance, fitness and endurance through mindful movement.
              </p>
            </div>
            <div className="text-center p-8 bg-card border border-border">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-primary/10 rounded-full">
                <Brain className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-medium mb-4">Mental Clarity</h3>
              <p className="text-muted-foreground leading-relaxed">
                Improve concentration and focus while reducing stress and anxiety through breathwork.
              </p>
            </div>
            <div className="text-center p-8 bg-card border border-border">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-primary/10 rounded-full">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-medium mb-4">Inner Peace</h3>
              <p className="text-muted-foreground leading-relaxed">
                Find calm and achieve equilibrium in both body and mind through meditation practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Classes Preview */}
      <section className="py-24 bg-foreground text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-primary-foreground/60 mb-4">Classes</p>
              <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
                Three weekly group classes
              </h2>
              <p className="text-primary-foreground/70 leading-relaxed mb-8">
                Whether you prefer a midweek evening class or starting your weekend well with a 
                Saturday morning session, there&apos;s a class for you.
              </p>
              <div className="space-y-4 mb-8 text-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span>Wednesday Evening</span>
                  </div>
                  <span className="text-primary-foreground/80 font-medium">£12</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span>Thursday Evening</span>
                  </div>
                  <span className="text-primary-foreground/80 font-medium">£12</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span>Saturday Morning</span>
                  </div>
                  <span className="text-primary-foreground/80 font-medium">£12</span>
                </div>
              </div>
              <Link
                href="/classes"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
              >
                Book a Class
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/488793016_1283178443242335_6377403352985373451_n-zsl9GNvBuPWu3fEguIlOSuM7JFF58j.jpg"
                alt="Outdoor yoga with students doing triangle pose"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Retreat Teaser */}
      <section className="py-24 bg-secondary">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] overflow-hidden order-2 lg:order-1">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/489023406_1281187083441471_8015423478911421530_n-mWA7miSm705UrF45GntSW5cEKckq54.jpg"
                alt="Yoga retreat in a beautiful rustic barn setting"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Retreats</p>
              <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
                Deepen your practice
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Escape the city and immerse yourself in a transformative yoga retreat. 
                Experience extended practice in beautiful settings with like-minded individuals.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our retreats offer the perfect opportunity to deepen your practice, 
                disconnect from daily stress, and reconnect with yourself.
              </p>
              <Link
                href="/retreats"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
              >
                Explore Retreats
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Google Reviews</p>
            <h2 className="text-4xl md:text-5xl font-light">What students say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-border p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="text-muted-foreground leading-relaxed mb-6">
                &ldquo;John makes it accessible and enjoyable for everyone. He gives variations on 
                each difficult pose so everyone feels they&apos;ve achieved something.&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary">E</span>
                </div>
                <div>
                  <p className="font-medium text-sm">Eugenia Keil</p>
                  <p className="text-xs text-muted-foreground">Google Review</p>
                </div>
              </div>
            </div>
            <div className="bg-card border border-border p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="text-muted-foreground leading-relaxed mb-6">
                &ldquo;John is a fantastic yoga teacher. He&apos;s able to facilitate the class so 
                it&apos;s suitable for beginners and more advanced yogis.&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary">A</span>
                </div>
                <div>
                  <p className="font-medium text-sm">Anne Daly</p>
                  <p className="text-xs text-muted-foreground">Google Review</p>
                </div>
              </div>
            </div>
            <div className="bg-card border border-border p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="text-muted-foreground leading-relaxed mb-6">
                &ldquo;John is a very experienced instructor, who explains and demonstrates every 
                pose with clarity. I highly recommend these classes.&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary">T</span>
                </div>
                <div>
                  <p className="font-medium text-sm">Thomas Theakston</p>
                  <p className="text-xs text-muted-foreground">Google Review</p>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm uppercase tracking-wider"
            >
              Read All Reviews
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <NewsletterSignup />

      {/* CTA Section */}
      <section className="py-24 bg-foreground text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">Ready to begin your journey?</h2>
          <p className="text-primary-foreground/70 text-lg mb-8">
            Whether you&apos;re a complete beginner or an experienced yogi, you&apos;re welcome to join our community.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
          >
            Get in Touch
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
