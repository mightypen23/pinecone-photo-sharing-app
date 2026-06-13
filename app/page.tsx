import Image from "next/image"
import Link from "next/link"
import { Users } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          {/* Logo */}
          <div className="mb-12">
            <div className="flex justify-center mb-8">
              <Image 
                src="/images/logo-placeholder.png" 
                alt="Pinecone" 
                width={180} 
                height={180}
                className="drop-shadow-lg"
              />
            </div>
            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="w-8 h-1 rounded-full bg-[var(--teal)]" />
              <span className="w-8 h-1 rounded-full bg-[var(--sage)]" />
              <span className="w-8 h-1 rounded-full bg-[var(--tan)]" />
            </div>
            <p className="mt-8 text-lg text-foreground leading-relaxed max-w-md mx-auto">
              Share your moments together. Create shared albums for your special events and collect memories from everyone who was there.
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {/* Create Album Card */}
            <Link href="/auth/login?next=/create" className="group">
              <div className="relative p-8 bg-card border-2 border-border hover:border-[var(--teal)] transition-all duration-300 rounded-lg polaroid-shadow group-hover:shadow-lg group-hover:-translate-y-1" style={{ transform: 'rotate(-1deg)' }}>
                <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[var(--teal)]" />
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-[var(--teal)] mb-5">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 6h-2.15a2.5 2.5 0 00-4.7 0H6.15a2.5 2.5 0 00-4.7 0H2a1 1 0 00-1 1v12a1 1 0 001 1h20a1 1 0 001-1V7a1 1 0 00-1-1zm-8-2.5a.5.5 0 111 0 .5.5 0 01-1 0zM6 9a2 2 0 110-4 2 2 0 010 4zm0 7a4 4 0 100-8 4 4 0 000 8zm8-4a2 2 0 100-4 2 2 0 000 4z" />
                    </svg>
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-foreground mb-3">
                    Create Album
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Hosting an event? Create a shared album and invite your guests to contribute their photos.
                  </p>
                  <div className="mt-5 inline-flex items-center text-[var(--teal)] text-sm font-semibold tracking-wide uppercase">
                    Get Started
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Join Album Card */}
            <Link href="/join" className="group">
              <div className="relative p-8 bg-card border-2 border-border hover:border-[var(--sage)] transition-all duration-300 rounded-lg polaroid-shadow group-hover:shadow-lg group-hover:-translate-y-1" style={{ transform: 'rotate(1deg)' }}>
                <div className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-[var(--sage)]" />
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-[var(--sage)] mb-5">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-foreground mb-3">
                    Join Album
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Have a code? Enter it to view and upload photos to a shared event album.
                  </p>
                  <div className="mt-5 inline-flex items-center text-[var(--sage)] text-sm font-semibold tracking-wide uppercase">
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
              <Link href="/auth/login" className="text-[var(--teal)] hover:underline underline-offset-4 font-medium">
                Sign in
              </Link>
              {" "}to access your albums.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border relative z-10">
        <p className="font-serif">Pinecone — Gather moments, share memories, cherish forever.</p>
      </footer>
    </main>
  )
}
