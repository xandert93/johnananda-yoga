import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin, Clock, Users, PoundSterling, Calendar } from "lucide-react"

export const metadata = {
  title: "Classes | Johnananda Yoga",
  description: "Weekly group yoga classes in Raynes Park and Wimbledon. Wednesday, Thursday, and Saturday sessions available.",
}

const groupClasses = [
  {
    day: "Wednesday",
    time: "7:00 PM - 8:15 PM",
    location: "St Saviour's Church Hall",
    address: "Grand Drive, Raynes Park, London, SW20 9DY",
    description: "A midweek class to help you unwind and reset after a busy day.",
    price: 12,
    dropIn: 15,
  },
  {
    day: "Thursday",
    time: "7:00 PM - 8:15 PM",
    location: "St James Church Hall",
    address: "Martin Way, Wimbledon Chase/Merton Park, London, SM4 4AR",
    description: "Perfect for building consistency in your practice throughout the week.",
    price: 12,
    dropIn: 15,
  },
  {
    day: "Saturday",
    time: "10:00 AM - 11:15 AM",
    location: "St Saviour's Church Hall",
    address: "Grand Drive, Raynes Park, London, SW20 9DY",
    description: "Start your weekend well with an energising morning session.",
    price: 12,
    dropIn: 15,
  },
]

const pricingOptions = [
  {
    name: "Drop-in",
    price: "£15",
    description: "Pay as you go",
    features: ["Single class access", "No commitment", "Great for trying out"],
  },
  {
    name: "Block of 5",
    price: "£55",
    perClass: "£11/class",
    description: "Most popular",
    features: ["5 classes", "Use within 8 weeks", "Save £20"],
    highlighted: true,
  },
  {
    name: "Block of 10",
    price: "£100",
    perClass: "£10/class",
    description: "Best value",
    features: ["10 classes", "Use within 16 weeks", "Save £50"],
  },
]

const privateAreas = [
  "Raynes Park",
  "Wimbledon",
  "Morden",
  "Merton Park",
  "Motspur Park",
  "New Malden",
  "Worcester Park",
]

export default function ClassesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-16">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/489023406_1281187083441471_8015423478911421530_n-mWA7miSm705UrF45GntSW5cEKckq54.jpg"
            alt="Yoga class in a beautiful rustic setting"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/85" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">Classes</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight">
            Join a <span className="italic">class</span>
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Join my group classes where we work on building our strength, flexibility, balance, 
            fitness and endurance. We also focus on improving our concentration and breathing, 
            helping us to achieve equilibrium in both body and mind.
          </p>
        </div>
      </section>

      {/* Group Classes */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Weekly Schedule</p>
            <h2 className="text-4xl md:text-5xl font-light">Group Classes</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {groupClasses.map((cls) => (
              <div key={cls.day} className="bg-card border border-border p-8 flex flex-col">
                <div className="mb-6">
                  <h3 className="text-2xl md:text-3xl font-medium mb-3">{cls.day}</h3>
                  <div className="flex items-center gap-2 text-primary mb-3">
                    <Clock className="w-5 h-5" />
                    <span className="text-base">{cls.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-accent font-semibold">
                    <PoundSterling className="w-5 h-5" />
                    <span className="text-xl">£{cls.price} per class</span>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {cls.description}
                </p>
                <div className="pt-6 border-t border-border mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-muted-foreground mt-1 shrink-0" />
                    <div>
                      <p className="font-medium">{cls.location}</p>
                      <p className="text-sm text-muted-foreground">{cls.address}</p>
                    </div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors w-full"
                >
                  Book This Class
                  <Calendar className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Pricing</p>
            <h2 className="text-4xl md:text-5xl font-light">Flexible options</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Choose the option that works best for you. Block bookings offer great savings.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingOptions.map((option) => (
              <div 
                key={option.name} 
                className={`p-8 flex flex-col ${
                  option.highlighted 
                    ? 'bg-primary text-primary-foreground border-2 border-primary' 
                    : 'bg-background border border-border'
                }`}
              >
                <p className={`text-sm uppercase tracking-wider mb-2 ${
                  option.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'
                }`}>
                  {option.description}
                </p>
                <h3 className="text-2xl md:text-3xl font-medium mb-2">{option.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-light">{option.price}</span>
                  {option.perClass && (
                    <span className={`text-base ml-3 ${
                      option.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'
                    }`}>
                      ({option.perClass})
                    </span>
                  )}
                </div>
                <ul className={`space-y-3 mb-8 flex-grow ${
                  option.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'
                }`}>
                  {option.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        option.highlighted ? 'bg-accent' : 'bg-primary'
                      }`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm uppercase tracking-wider transition-colors w-full ${
                    option.highlighted
                      ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">What to Expect</p>
              <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
                Classes for all levels
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  My classes are designed to be accessible and enjoyable for everyone, from 
                  complete beginners to experienced practitioners.
                </p>
                <p>
                  I provide variations on each pose so everyone can participate according to 
                  their fitness level and feel they&apos;ve achieved something meaningful.
                </p>
                <p>
                  Each class incorporates a balance of asanas (poses), pranayama (breathing exercises), 
                  and moments of meditation to help you find calm and clarity.
                </p>
              </div>
            </div>
            <div className="bg-secondary/50 p-12">
              <h3 className="text-xl font-medium mb-6">In each class you&apos;ll work on:</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  <span>Strength & Flexibility</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  <span>Balance & Coordination</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  <span>Fitness & Endurance</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  <span>Concentration & Focus</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  <span>Breathing Techniques</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  <span>Relaxation & Mindfulness</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Private Lessons */}
      <section className="py-24 bg-foreground text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-5 h-5 text-accent" />
                <p className="text-sm uppercase tracking-[0.2em] text-primary-foreground/60">Personalised Instruction</p>
              </div>
              <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
                Private Lessons
              </h2>
              <p className="text-primary-foreground/70 leading-relaxed mb-6">
                For those who prefer personalised instruction, I offer private yoga lessons 
                to individuals and groups. Private sessions allow for tailored guidance 
                specific to your goals, whether that&apos;s injury recovery, deepening your 
                practice, or simply enjoying a more intimate setting.
              </p>
              <div className="bg-primary-foreground/10 p-8 mb-8">
                <p className="text-sm uppercase tracking-wider text-primary-foreground/60 mb-3">Private Lesson Pricing</p>
                <p className="text-4xl font-light">From £50 per session</p>
                <p className="text-primary-foreground/60 text-base mt-2">Price varies by location and group size</p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
              >
                Enquire About Private Lessons
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-6 text-primary-foreground/80">Areas Covered</h3>
              <div className="grid grid-cols-2 gap-4">
                {privateAreas.map((area) => (
                  <div key={area} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <span className="text-primary-foreground/70">{area}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  <span className="text-primary-foreground/70">Surrounding areas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">Ready to join?</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Get in touch to book your spot or ask any questions about the classes.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
          >
            Contact Me
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
