import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata = {
  title: "About | Johnananda Yoga",
  description: "Learn about John's yoga journey, training in India, and philosophy of inclusive, mindful yoga practice.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">About</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight">
            Meet <span className="italic">Johnananda</span>
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6606cf_e45f48b59a3948ed90deeef9d7f1380e~mv2-HxvnhT4hvjZiSAiYThEDDQcHXGjvHG.avif"
                alt="John - Johnananda Yoga instructor"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:pt-12">
              <h2 className="text-3xl md:text-4xl font-light mb-8 leading-tight">
                The name &ldquo;Johnananda&rdquo;
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                While training to become a yoga teacher in India, the birthplace of yoga, I was given 
                the nickname Johnananda. In Sanskrit, &ldquo;ananda&rdquo; means bliss or happiness — a fitting 
                reminder of what yoga can bring to our lives.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I&apos;ve trained in Hatha, Ashtanga, and Yin yoga. Through these practices, I&apos;ve experienced 
                the amazing benefits of yoga — enhancing strength, fitness, flexibility, balance 
                and concentration.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Yoga has not only helped me recover from injuries, but also made me feel rejuvenated. 
                Now I invite you to join me on the mat to revitalise your body and mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Training</p>
            <h2 className="text-4xl md:text-5xl font-light">Yoga Disciplines</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-border bg-background">
              <span className="text-5xl font-light text-primary/30 mb-4 block">01</span>
              <h3 className="text-2xl font-medium mb-4">Hatha Yoga</h3>
              <p className="text-muted-foreground leading-relaxed">
                The foundation of all yoga styles, focusing on physical postures and breath control 
                to prepare the body for meditation.
              </p>
            </div>
            <div className="p-8 border border-border bg-background">
              <span className="text-5xl font-light text-primary/30 mb-4 block">02</span>
              <h3 className="text-2xl font-medium mb-4">Ashtanga Yoga</h3>
              <p className="text-muted-foreground leading-relaxed">
                A dynamic, physically demanding practice that synchronizes breath with a progressive 
                series of postures.
              </p>
            </div>
            <div className="p-8 border border-border bg-background">
              <span className="text-5xl font-light text-primary/30 mb-4 block">03</span>
              <h3 className="text-2xl font-medium mb-4">Yin Yoga</h3>
              <p className="text-muted-foreground leading-relaxed">
                A slow-paced style with postures held for longer periods, targeting deep connective 
                tissues and promoting relaxation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/488793016_1283178443242335_6377403352985373451_n-zsl9GNvBuPWu3fEguIlOSuM7JFF58j.jpg"
                alt="Outdoor yoga session with students"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6606cf_127d126df232478b8bce3e0295d7e264~mv2-0AYIk3xPOYOgB5jRwI9CEbdeqSTdLG.avif"
                alt="Yoga class in a rustic barn setting"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-secondary/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Philosophy</p>
            <h2 className="text-4xl md:text-5xl font-light">A Welcoming Community</h2>
          </div>
          <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
            <p>
              Welcome to our yoga community, where we embrace the uniqueness of every individual. 
              In my classes, there is no competition — only personal growth and celebration of 
              what each of us can achieve.
            </p>
            <p>
              Yoga is more than just physical exercise. It encompasses a lifestyle that can enhance 
              our busy London lives, helping us improve our mental health and find calm.
            </p>
            <p>
              Whether you prefer focusing on poses (asanas), breathing exercises (pranayama), 
              meditation or a combination of all three, you can find what resonates with you 
              and integrate it into your daily life.
            </p>
            <p>
              Managing stress is important for maintaining a healthy immune system. High stress 
              levels can weaken our ability to fight infections and increase the risk of 
              cardiovascular diseases. Incorporating stress-reducing practices such as yoga 
              can help protect us and boost our immunity.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-foreground text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">Ready to start?</h2>
          <p className="text-primary-foreground/70 text-lg mb-8">
            Join me on the mat and discover the transformative power of yoga.
          </p>
          <Link
            href="/classes"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
          >
            View Classes
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
