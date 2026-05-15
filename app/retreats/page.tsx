import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, MapPin, Clock, Check, Sun, Utensils, Bed } from "lucide-react"

export const metadata = {
  title: "Retreats | Johnananda Yoga",
  description: "Escape the city and immerse yourself in a transformative yoga retreat with Johnananda.",
}

const retreatFeatures = [
  {
    icon: Sun,
    title: "Daily Yoga Sessions",
    description: "Morning and evening practice to energise and restore",
  },
  {
    icon: Utensils,
    title: "Nourishing Meals",
    description: "Healthy, vegetarian cuisine to support your practice",
  },
  {
    icon: Bed,
    title: "Comfortable Accommodation",
    description: "Peaceful surroundings for rest and reflection",
  },
]

const upcomingRetreats = [
  {
    title: "Summer Wellness Retreat",
    dates: "14-16 August 2026",
    location: "Sussex Countryside",
    description: "A weekend of rejuvenation in the beautiful English countryside. Perfect for those looking to deepen their practice and disconnect from daily stress.",
    price: 395,
    deposit: 100,
    spotsLeft: 6,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6606cf_127d126df232478b8bce3e0295d7e264~mv2-0AYIk3xPOYOgB5jRwI9CEbdeqSTdLG.avif",
  },
  {
    title: "Autumn Restoration Retreat",
    dates: "23-25 October 2026",
    location: "Kent Countryside",
    description: "As the leaves change, take time to restore and reflect. This retreat focuses on Yin yoga and meditation for deep relaxation.",
    price: 425,
    deposit: 100,
    spotsLeft: 8,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/489023406_1281187083441471_8015423478911421530_n-mWA7miSm705UrF45GntSW5cEKckq54.jpg",
  },
]

const included = [
  "2 nights accommodation",
  "All yoga sessions (4-5 per retreat)",
  "All meals (vegetarian)",
  "Guided meditation sessions",
  "Nature walks",
  "Free time for reflection",
]

export default function RetreatsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6606cf_127d126df232478b8bce3e0295d7e264~mv2-0AYIk3xPOYOgB5jRwI9CEbdeqSTdLG.avif"
            alt="Yoga retreat in a beautiful rustic barn"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-primary-foreground">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/80 mb-6">Retreats</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight mb-6">
            Deepen your <span className="italic">practice</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Escape the city and immerse yourself in a transformative yoga retreat experience.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12">
            Our retreats offer the perfect opportunity to step away from the demands of daily life, 
            immerse yourself in yoga practice, and reconnect with yourself in beautiful, peaceful settings.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {retreatFeatures.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-primary/10 rounded-full">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-medium mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Retreats */}
      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Upcoming</p>
            <h2 className="text-4xl md:text-5xl font-light">2026 Retreats</h2>
          </div>
          <div className="space-y-12">
            {upcomingRetreats.map((retreat, index) => (
              <div 
                key={retreat.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`relative aspect-[4/3] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Image
                    src={retreat.image}
                    alt={retreat.title}
                    fill
                    className="object-cover"
                  />
                  {retreat.spotsLeft <= 6 && (
                    <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-4 py-2 text-sm font-medium">
                      Only {retreat.spotsLeft} spots left
                    </div>
                  )}
                </div>
                <div className={`bg-background p-8 lg:p-12 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="text-3xl md:text-4xl font-light mb-4">{retreat.title}</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span className="text-base">{retreat.dates}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span className="text-base">{retreat.location}</span>
                    </div>
                  </div>
                  <p className="text-base text-muted-foreground leading-relaxed mb-8">
                    {retreat.description}
                  </p>
                  <div className="border-t border-border pt-6 mb-6">
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Full price</p>
                        <p className="text-4xl md:text-5xl font-light">£{retreat.price}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground mb-1">Secure your spot with</p>
                        <p className="text-2xl font-semibold text-primary">£{retreat.deposit} deposit</p>
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/contact?retreat=true"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors w-full"
                  >
                    Reserve Your Spot
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">What&apos;s Included</p>
              <h2 className="text-4xl md:text-5xl font-light mb-8">Everything you need</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our retreats are designed to be all-inclusive so you can fully relax and focus on your practice. 
                All you need to bring is yourself, comfortable clothes, and an open mind.
              </p>
              <ul className="space-y-4">
                {included.map((item) => (
                  <li key={item} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/488793016_1283178443242335_6377403352985373451_n-zsl9GNvBuPWu3fEguIlOSuM7JFF58j.jpg"
                alt="Outdoor yoga practice"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Booking Info */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">How to Book</h2>
          <p className="text-primary-foreground/80 text-lg mb-12 max-w-2xl mx-auto">
            Secure your place on a retreat with a deposit. The remaining balance is due 4 weeks before the retreat date.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-primary-foreground/10 p-8">
              <div className="text-5xl font-light mb-3">1</div>
              <h3 className="text-lg font-medium mb-2">Get in Touch</h3>
              <p className="text-base text-primary-foreground/70">
                Contact me to check availability and ask any questions
              </p>
            </div>
            <div className="bg-primary-foreground/10 p-8">
              <div className="text-5xl font-light mb-3">2</div>
              <h3 className="text-lg font-medium mb-2">Pay Deposit</h3>
              <p className="text-base text-primary-foreground/70">
                Secure your spot with a £100 deposit
              </p>
            </div>
            <div className="bg-primary-foreground/10 p-8">
              <div className="text-5xl font-light mb-3">3</div>
              <h3 className="text-lg font-medium mb-2">Final Payment</h3>
              <p className="text-base text-primary-foreground/70">
                Pay the remaining balance 4 weeks before
              </p>
            </div>
          </div>
          <Link
            href="/contact?retreat=true"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
          >
            Enquire About Retreats
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-card">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">FAQ</p>
            <h2 className="text-4xl md:text-5xl font-light">Common Questions</h2>
          </div>
          <div className="space-y-8">
            <div className="border-b border-border pb-8">
              <h3 className="text-xl font-medium mb-3">Do I need to be experienced to attend?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Not at all! Our retreats welcome all levels, from complete beginners to experienced practitioners. 
                I provide variations for every pose so everyone can participate fully.
              </p>
            </div>
            <div className="border-b border-border pb-8">
              <h3 className="text-xl font-medium mb-3">What should I bring?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Comfortable yoga clothes, layers for outdoor activities, toiletries, and anything you need for a relaxing weekend. 
                Yoga mats and props are provided.
              </p>
            </div>
            <div className="border-b border-border pb-8">
              <h3 className="text-xl font-medium mb-3">Can I attend alone?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Absolutely! Many guests come solo and leave with new friends. Our retreats create a warm, 
                welcoming community atmosphere.
              </p>
            </div>
            <div className="border-b border-border pb-8">
              <h3 className="text-xl font-medium mb-3">What is the cancellation policy?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Deposits are non-refundable but can be transferred to a future retreat. 
                Full refunds (minus deposit) are available up to 4 weeks before the retreat date.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
