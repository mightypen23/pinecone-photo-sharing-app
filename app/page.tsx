import Link from "next/link"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PineconeLogo } from "@/components/pinecone-logo"
import { LandingShowcase } from "@/components/landing-showcase"
import { HeroInvitationCard } from "@/components/hero-invitation-card"
import { 
  Camera, 
  ArrowRight, 
  QrCode, 
  Printer, 
  Users,
  ShieldCheck, 
  Download, 
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PixelBlast } from "@/components/pixel-blast"

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f5] text-[#141414] relative">
      {/* React Bits Pixel Blast Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-45">
        <PixelBlast
          variant="square"
          pixelSize={5}
          color="#e5dfd3"
          accentColor="#f95c4b"
          transparent={true}
          lightMode={true}
          patternScale={3}
          patternDensity={1.2}
          speed={0.25}
          enableRipples={true}
          hoverEffect="grow"
          edgeFade={0.2}
          className="w-full h-full"
        />
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 bg-[#faf9f5]/85 backdrop-blur-md border-b border-[#e5dfd3] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <PineconeLogo size="md" href="/" showTagline />
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#6e675e]">
              <a href="#how-it-works" className="hover:text-[#141414] transition-colors">How It Works</a>
              <a href="#invitations" className="hover:text-[#141414] transition-colors">Print Invitation</a>
              <a href="#features" className="hover:text-[#141414] transition-colors">Features</a>
              <a href="#use-cases" className="hover:text-[#141414] transition-colors">Use Cases</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/join" 
              className="text-xs sm:text-sm font-medium text-[#6e675e] hover:text-[#141414] transition-colors"
            >
              Join with Code
            </Link>
            <Button asChild className="bg-[#f95c4b] hover:bg-[#e54b3a] text-white font-semibold text-xs sm:text-sm rounded-xl px-5 h-10 shadow-xs hover:shadow-md transition-all">
              <Link href="/auth/login?next=/create">
                Create Event Album
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Content wrapper with relative z-10 */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* HERO SECTION */}
        <section className="relative pt-10 pb-16 md:pt-16 md:pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Copy & Actions */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                {/* Concrete, Credible Eyebrow Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#e5dfd3] text-xs font-medium text-[#141414] mb-6 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#f95c4b] animate-pulse" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#141414] font-semibold">
                    Trusted at 500+ weddings &amp; landmark celebrations
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#141414] leading-[1.08] text-balance">
                  Every angle. Every memory.{" "}
                  <span className="block text-[#f95c4b] italic font-serif mt-1">
                    One collective vault.
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="mt-5 text-base sm:text-lg text-[#6e675e] max-w-xl leading-relaxed text-balance">
                  Printable table invitations with smart QR codes. Guests simply point their phone camera and drop original, uncompressed photos in seconds. No app downloads. No account creation.
                </p>

                {/* Differentiated CTA Group: Dominant Primary + Ghost Secondary */}
                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                  <Button asChild size="lg" className="h-13 px-8 text-sm font-semibold bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl shadow-md hover:shadow-lg transition-all justify-center">
                    <Link href="/auth/login?next=/create">
                      Create Event Album
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>

                  <Link 
                    href="/join" 
                    className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#6e675e] hover:text-[#141414] transition-colors py-3 px-4 rounded-xl hover:bg-[#e5dfd3]/30 group"
                  >
                    <QrCode className="w-4 h-4 text-[#f95c4b] group-hover:scale-110 transition-transform" />
                    <span>Have a code? Join event</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8a847b] group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>

                {/* Collapsed Horizontal Proof Metric Strip */}
                <div className="mt-10 pt-6 border-t border-[#e5dfd3]/80 w-full flex flex-wrap items-center justify-between gap-y-3 gap-x-6 text-xs text-[#6e675e]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#141414] font-mono uppercase tracking-wider text-[11px]">No apps</span>
                    <span className="text-[#8a847b]">•</span>
                    <span>Zero guest barrier</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#141414] font-mono uppercase tracking-wider text-[11px]">100%</span>
                    <span className="text-[#8a847b]">•</span>
                    <span>Original RAW fidelity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#141414] font-mono uppercase tracking-wider text-[11px]">1-Click</span>
                    <span className="text-[#8a847b]">•</span>
                    <span>Print invitation card</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#141414] font-mono uppercase tracking-wider text-[11px]">Instant</span>
                    <span className="text-[#8a847b]">•</span>
                    <span>Live real-time vault</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Visual with Real Product Artifact */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
                <HeroInvitationCard />
              </div>
            </div>
          </div>
        </section>

        {/* THE TACTILE & DIGITAL PROTOCOL SHOWCASE */}
        <LandingShowcase />

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="py-20 bg-[#f5f1eb]/85 backdrop-blur-xs border-y border-[#e5dfd3]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#f95c4b]">The Experience</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#141414] mt-2">
                Three steps to never missing a single memory.
              </h2>
              <p className="text-[#6e675e] mt-4 text-base">
                Say goodbye to chasing guests on WhatsApp or paying $300 for disposable cameras that produce 10 blurry shots.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="bg-white/95 p-8 rounded-2xl border border-[#e5dfd3] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#000000] text-[#f95c4b] font-serif text-xl font-bold flex items-center justify-center mb-6">
                    1
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141414] mb-3">
                    Create in 10 seconds
                  </h3>
                  <p className="text-sm text-[#6e675e] leading-relaxed">
                    Name your event and get an instant private 6-character code alongside an elegant printable invitation card ready to print.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#f5f1eb] text-xs font-mono text-[#f95c4b]">
                  Instant code &amp; invitation card generated
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-white/95 p-8 rounded-2xl border border-[#e5dfd3] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#000000] text-[#f95c4b] font-serif text-xl font-bold flex items-center justify-center mb-6">
                    2
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141414] mb-3">
                    Guests scan &amp; snap
                  </h3>
                  <p className="text-sm text-[#6e675e] leading-relaxed">
                    Zero app downloads or accounts required for guests. They point their camera at the code and upload multiple high-res shots in seconds.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#f5f1eb] text-xs font-mono text-[#f95c4b]">
                  Native browser camera &amp; gallery
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-white/95 p-8 rounded-2xl border border-[#e5dfd3] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#000000] text-[#f95c4b] font-serif text-xl font-bold flex items-center justify-center mb-6">
                    3
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141414] mb-3">
                    High-res vault &amp; archive
                  </h3>
                  <p className="text-sm text-[#6e675e] leading-relaxed">
                    Watch photos pour in real-time as your celebration unfolds, then download the full-resolution archive in one click.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#f5f1eb] text-xs font-mono text-[#f95c4b]">
                  Full-resolution archive in 1 click
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENTO GRID FEATURES SECTION */}
        <section id="features" className="py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#f95c4b]">Engineered for Celebrations</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#141414] mt-2">
                Built for landmark occasions.
              </h2>
              <p className="text-[#6e675e] mt-4 text-base">
                From intimate private dinners to 500-person wedding banquets and corporate conferences.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Feature 1: Printable Invitation Cards */}
              <div
                id="invitations"
                className="md:col-span-2 bg-[#000000] text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 border border-white/15">
                    <Printer className="w-6 h-6 text-[#f95c4b]" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium mb-3">
                    Pre-Formatted Printable Invitation Cards
                  </h3>
                  <p className="text-[#e5dfd3] text-base leading-relaxed max-w-lg">
                    Every album comes with an automatic, press-ready invitation card template. Place them on dining tables, cocktail bars, or reception stands so guests can scan and snap right away.
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-mono text-[#f95c4b]">
                    Standard Invitation Card Format
                  </div>
                  <div className="text-xs text-white/60">
                    Crisp Vector QR &amp; Exact Palette
                  </div>
                </div>
              </div>

              {/* Feature 2: Zero Guest Friction */}
              <div className="bg-white/95 p-8 rounded-3xl border border-[#e5dfd3] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#faf9f5] flex items-center justify-center mb-6 border border-[#e5dfd3]">
                    <Users className="w-6 h-6 text-[#f95c4b]" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141414] mb-2">
                    Zero Guest Friction
                  </h3>
                  <p className="text-sm text-[#6e675e] leading-relaxed">
                    Guests never need to download an app, create an account, or enter personal data. They simply point their camera at the invitation card and upload instantly.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#f5f1eb] text-xs font-mono text-[#f95c4b]">
                  Instant mobile web upload
                </div>
              </div>

              {/* Feature 3: Full Resolution Quality */}
              <div className="bg-white/95 p-8 rounded-3xl border border-[#e5dfd3] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#faf9f5] flex items-center justify-center mb-6 border border-[#e5dfd3]">
                    <Download className="w-6 h-6 text-[#f95c4b]" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141414] mb-2">
                    True Full Resolution
                  </h3>
                  <p className="text-sm text-[#6e675e] leading-relaxed">
                    Unlike messaging apps that compress pictures into blurry 400KB files, Pinecone preserves the pristine high-definition fidelity of every shot.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#f5f1eb] text-xs font-mono text-[#f95c4b]">
                  Original camera sensor fidelity
                </div>
              </div>

              {/* Feature 4: Privacy & Moderation */}
              <div className="md:col-span-2 bg-[#f5f1eb]/90 p-8 sm:p-10 rounded-3xl border border-[#e5dfd3] flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-6 border border-[#e5dfd3]">
                    <ShieldCheck className="w-6 h-6 text-[#000000]" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#141414] mb-3">
                    Host-First Privacy &amp; Instant Moderation
                  </h3>
                  <p className="text-sm text-[#6e675e] leading-relaxed max-w-xl">
                    Albums are strictly private to those who hold the 6-character code or scan the QR. As the host, you hold full deletion controls and can lock or archive albums anytime.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#141414] bg-white px-3 py-1.5 rounded-lg border border-[#e5dfd3]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#f95c4b]" /> Private code access
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#141414] bg-white px-3 py-1.5 rounded-lg border border-[#e5dfd3]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#f95c4b]" /> 1-Click host photo removal
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#141414] bg-white px-3 py-1.5 rounded-lg border border-[#e5dfd3]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#f95c4b]" /> No search engine indexing
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* USE CASES SECTION */}
        <section id="use-cases" className="py-20 bg-[#141414] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#f95c4b]">Curated For Every Occasion</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mt-2">
                Wherever memories happen.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#f95c4b]/50 transition-colors">
                <h3 className="font-serif text-xl font-medium text-white mb-2">Weddings &amp; Galas</h3>
                <p className="text-xs text-[#e5dfd3]/80 leading-relaxed">
                  Catch candid laughter from every reception table, dance circle, and morning-after brunch that the hired photographer missed.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#f95c4b]/50 transition-colors">
                <h3 className="font-serif text-xl font-medium text-white mb-2">Corporate Summits</h3>
                <p className="text-xs text-[#e5dfd3]/80 leading-relaxed">
                  Empower attendees and sponsors to pool live photos during keynotes, hackathons, and company offsites seamlessly.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#f95c4b]/50 transition-colors">
                <h3 className="font-serif text-xl font-medium text-white mb-2">Milestone Birthdays</h3>
                <p className="text-xs text-[#e5dfd3]/80 leading-relaxed">
                  Celebrate 30th, 50th, or retirement parties. Display guest selfies and heartfelt memories live as the night unfolds.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#f95c4b]/50 transition-colors">
                <h3 className="font-serif text-xl font-medium text-white mb-2">Retreats &amp; Group Trips</h3>
                <p className="text-xs text-[#e5dfd3]/80 leading-relaxed">
                  One consolidated repository for the weekend ski chalet, beach villa, or family reunion. Everyone adds, everyone keeps.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="py-24 px-4 sm:px-6 bg-[#faf9f5]/85 backdrop-blur-xs text-center relative overflow-hidden">
          <div className="max-w-3xl mx-auto">
            <PineconeLogo size="lg" className="mx-auto mb-6" />
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#141414] tracking-tight text-balance">
              Start collecting every angle of your event today.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#6e675e] leading-relaxed max-w-xl mx-auto">
              Create an album in 10 seconds. Get your printable QR stand and let your guests capture the moments that matter.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="h-13 px-8 text-base bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl shadow-md hover:shadow-lg transition-all">
                <Link href="/auth/login?next=/create">
                  Create Event Album
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="h-13 px-7 text-base border-2 border-[#e5dfd3] bg-white hover:bg-[#f5f1eb] text-[#141414] rounded-xl">
                <Link href="/join">
                  Enter Album Code
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-auto py-10 bg-[#f5f1eb]/90 backdrop-blur-xs border-t border-[#e5dfd3] text-xs text-[#6e675e]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <PineconeLogo size="xs" />
              <span className="font-serif tracking-wide text-[#141414]">pinecone</span>
              <span>—</span>
              <span>every moment, everyone&apos;s lens</span>
            </div>

            <div className="flex items-center gap-6">
              <Link href="/join" className="hover:text-[#141414] transition-colors">Join Album</Link>
              <Link href="/auth/login?next=/create" className="hover:text-[#141414] transition-colors">Host an Event</Link>
              <Link href="/auth/login" className="hover:text-[#141414] transition-colors">Sign In</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
