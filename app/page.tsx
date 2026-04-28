import Link from "next/link"
import { Camera, Users, Sparkles } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background image with color overlay */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/gathering-bg.jpg)' }}
      />
      {/* Warm color mask overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-[var(--coral)]/70 via-[var(--goldenrod)]/50 to-[var(--teal)]/60" />
      {/* Additional darkening for readability */}
      <div className="fixed inset-0 bg-background/75" />
      <div className="fixed inset-0 confetti-bg opacity-20" />
      
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          {/* Logo/Brand */}
          <div className="mb-10">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-[var(--coral)] via-[var(--goldenrod)] to-[var(--teal)] mb-6 shadow-lg" style={{ transform: 'rotate(-2deg)' }}>
              <div className="w-20 h-20 rounded-full bg-card flex items-center justify-center">
                <Camera className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-medium tracking-tight text-foreground italic">
              Gather
            </h1>
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="w-8 h-1 rounded-full bg-[var(--coral)]" />
              <span className="w-8 h-1 rounded-full bg-[var(--goldenrod)]" />
              <span className="w-8 h-1 rounded-full bg-[var(--teal)]" />
            </div>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-md mx-auto">
              Share your moments together. Create shared albums for your special events and collect memories from everyone who was there.
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {/* Create Album Card */}
            <Link href="/auth/login?next=/create" className="group">
              <div className="relative p-8 bg-card border-2 border-border hover:border-[var(--coral)] transition-all duration-300 rounded-xl polaroid-shadow group-hover:shadow-xl group-hover:-translate-y-1" style={{ transform: 'rotate(-1deg)' }}>
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[var(--coral)]" />
                <div className="absolute top-4 -right-1 w-4 h-4 rounded-full bg-[var(--goldenrod)]" />
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--coral)] to-[var(--rose)] mb-5">
                    <Camera className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-foreground mb-3 italic">
                    Create Album
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Hosting an event? Create a shared album and invite your guests to contribute their photos.
                  </p>
                  <div className="mt-5 inline-flex items-center text-[var(--coral)] text-sm font-semibold tracking-wide uppercase">
                    Get Started
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Join Album Card */}
            <Link href="/join" className="group">
              <div className="relative p-8 bg-card border-2 border-border hover:border-[var(--teal)] transition-all duration-300 rounded-xl polaroid-shadow group-hover:shadow-xl group-hover:-translate-y-1" style={{ transform: 'rotate(1deg)' }}>
                <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-[var(--teal)]" />
                <div className="absolute top-4 -left-1 w-4 h-4 rounded-full bg-[var(--lavender)]" />
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--teal)] to-[var(--lavender)] mb-5">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-foreground mb-3 italic">
                    Join Album
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Have a code? Enter it to view and upload photos to a shared event album.
                  </p>
                  <div className="mt-5 inline-flex items-center text-[var(--teal)] text-sm font-semibold tracking-wide uppercase">
                    Enter Code
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Sign In Link */}
          <div className="mt-14">
            <p className="text-muted-foreground text-sm">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-primary hover:underline underline-offset-4 font-medium">
                Sign in
              </Link>
              {" "}to access your albums.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border relative z-10">
        <p className="font-serif italic">Gather memories, share moments, cherish forever.</p>
      </footer>
    </main>
  )
}
