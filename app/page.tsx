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
    <main className="min-h-screen flex flex-col relative">
      {/* Subtle texture overlay */}
      <div className="fixed inset-0 retro-texture" />
      
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          {/* Logo/Brand */}
          <div className="mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 border-2 border-primary/30 bg-card mb-6 polaroid-shadow" style={{ transform: 'rotate(-2deg)' }}>
              <Camera className="w-9 h-9 text-primary" />
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-medium tracking-tight text-foreground italic">
              Gather
            </h1>
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="w-12 h-px bg-border" />
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="w-12 h-px bg-border" />
            </div>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-md mx-auto">
              Share your moments together. Create shared albums for your special events and collect memories from everyone who was there.
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {/* Create Album Card */}
            <Link href="/auth/login?next=/create" className="group">
              <div className="relative p-8 bg-card border-2 border-border hover:border-primary/50 transition-all duration-300 polaroid-shadow group-hover:shadow-xl" style={{ transform: 'rotate(-1deg)' }}>
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent/20 border border-accent/30" style={{ transform: 'rotate(12deg)' }} />
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 border-2 border-primary/20 bg-primary/5 mb-5">
                    <Camera className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-foreground mb-3 italic">
                    Create Album
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Hosting an event? Create a shared album and invite your guests to contribute their photos.
                  </p>
                  <div className="mt-5 inline-flex items-center text-primary text-sm font-medium tracking-wide uppercase">
                    Get Started
                    <span className="ml-2">&rarr;</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Join Album Card */}
            <Link href="/join" className="group">
              <div className="relative p-8 bg-card border-2 border-border hover:border-primary/50 transition-all duration-300 polaroid-shadow group-hover:shadow-xl" style={{ transform: 'rotate(1deg)' }}>
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary/10 border border-primary/20" style={{ transform: 'rotate(-8deg)' }} />
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 border-2 border-primary/20 bg-primary/5 mb-5">
                    <Users className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-foreground mb-3 italic">
                    Join Album
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Have a code? Enter it to view and upload photos to a shared event album.
                  </p>
                  <div className="mt-5 inline-flex items-center text-primary text-sm font-medium tracking-wide uppercase">
                    Enter Code
                    <span className="ml-2">&rarr;</span>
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
