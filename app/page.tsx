import Link from "next/link"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PineconeLogo } from "@/components/pinecone-logo"
import { LandingShowcase } from "@/components/landing-showcase"
import { HeroInvitationCard } from "@/components/hero-invitation-card"
import { HeroJoinBar } from "@/components/hero-join-bar"
import {
  ArrowRight,
  Heart,
  Cake,
  Plane,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PixelBlast } from "@/components/pixel-blast"

const OCCASIONS = [
  {
    icon: Heart,
    title: "Weddings",
    subtitle: "Candid moments from every table.",
  },
  {
    icon: Cake,
    title: "Birthdays",
    subtitle: "Every toast and selfie, together.",
  },
  {
    icon: Plane,
    title: "Trips",
    subtitle: "One shared vacation album.",
  },
  {
    icon: Users,
    title: "Gatherings",
    subtitle: "Reunions, dinners, and parties.",
  },
]

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f5] text-[#141414] relative">
      {/* Subtle Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-35">
        <PixelBlast
          variant="square"
          pixelSize={5}
          color="#e5dfd3"
          accentColor="#f95c4b"
          transparent={true}
          lightMode={true}
          patternScale={3}
          patternDensity={1.1}
          speed={0.25}
          enableRipples={true}
          hoverEffect="grow"
          edgeFade={0.2}
          className="w-full h-full"
        />
      </div>

      {/* Clean Sticky Navigation */}
      <header className="sticky top-0 z-50 bg-[#faf9f5]/90 backdrop-blur-md border-b border-[#e5dfd3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <PineconeLogo size="md" href="/" />
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57524b]">
              <a href="#how-it-works" className="hover:text-[#141414] transition-colors">
                How it works
              </a>
              <a href="#occasions" className="hover:text-[#141414] transition-colors">
                Occasions
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              asChild
              variant="ghost"
              className="text-xs sm:text-sm font-semibold text-[#141414] hover:bg-[#e5dfd3]/70 hover:text-[#141414] rounded-xl px-3.5 h-10"
            >
              <Link href="/join">Join Event</Link>
            </Button>

            <Button
              asChild
              className="bg-[#141414] hover:bg-[#000000] text-white font-semibold text-xs sm:text-sm rounded-xl px-4 sm:px-5 h-10 shadow-xs transition-all"
            >
              <Link href="/auth/login?next=/create">
                Create Album
                <ArrowRight className="w-4 h-4 ml-1.5 text-[#f95c4b]" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col">
        {/* HERO SECTION — Guided by UX, minimal copy */}
        <section className="pt-10 pb-16 md:pt-16 md:pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Clear Headline + Direct Actions */}
              <div className="lg:col-span-6 flex flex-col items-start text-left">
                <h1 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-[#141414] leading-[1.08] text-balance">
                  Every guest&apos;s photos,{" "}
                  <span className="block text-[#c83728] italic font-serif mt-1">
                    all in one place.
                  </span>
                </h1>

                <p className="mt-4 text-base sm:text-lg text-[#57524b] max-w-md leading-relaxed">
                  Put a QR card on the table. Guests scan with their phone camera and share photos—no app needed.
                </p>

                {/* Host Action */}
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="h-13 px-7 text-sm sm:text-base font-semibold bg-[#141414] hover:bg-[#000000] text-white rounded-xl shadow-md transition-all"
                  >
                    <Link href="/auth/login?next=/create">
                      Create Your Album
                      <ArrowRight className="w-4 h-4 ml-2 text-[#f95c4b]" />
                    </Link>
                  </Button>
                  <span className="text-xs font-medium text-[#57524b]">
                    Takes 10 seconds
                  </span>
                </div>

                {/* Inline Guest Action — Immediate UX path for guests */}
                <HeroJoinBar />
              </div>

              {/* Right Column: Interactive Printable Card Preview */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <HeroInvitationCard />
              </div>
            </div>
          </div>
        </section>

        {/* VISUAL 3-STEP STORYBOARD */}
        <LandingShowcase />

        {/* OCCASIONS — Short, visual, zero clutter */}
        <section id="occasions" className="py-16 sm:py-20 bg-[#141414] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-lg mx-auto mb-12">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
                Made for moments together.
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {OCCASIONS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#f95c4b]/60 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#f95c4b]" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#e5dfd3]">
                      {item.subtitle}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="py-20 px-4 sm:px-6 bg-[#faf9f5]/90 text-center">
          <div className="max-w-xl mx-auto">
            <PineconeLogo size="lg" showWordmark={false} className="mx-auto mb-5" />
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141414] tracking-tight">
              Ready for your next gathering?
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto h-13 px-8 text-base font-semibold bg-[#141414] hover:bg-[#000000] text-white rounded-xl shadow-md transition-all"
              >
                <Link href="/auth/login?next=/create">
                  Create an Album
                  <ArrowRight className="w-4 h-4 ml-2 text-[#f95c4b]" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-13 px-7 text-base font-semibold border-2 border-[#141414]/20 bg-white hover:bg-[#e5dfd3] text-[#141414] hover:text-[#141414] rounded-xl transition-all"
              >
                <Link href="/join">Join with Code</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMAL FOOTER */}
      <footer className="relative z-10 py-8 bg-[#f5f1eb] border-t border-[#e5dfd3] text-xs text-[#57524b]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <PineconeLogo size="xs" />
            <span className="text-[#8a847b]">•</span>
            <span>Every guest&apos;s photos, one shared album</span>
          </div>

          <div className="flex items-center gap-6 font-medium text-[#141414]">
            <Link href="/join" className="hover:text-[#c83728] transition-colors">
              Join Event
            </Link>
            <Link href="/auth/login?next=/create" className="hover:text-[#c83728] transition-colors">
              Create Album
            </Link>
            <Link href="/auth/login" className="hover:text-[#c83728] transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
