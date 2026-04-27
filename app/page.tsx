import Link from "next/link"
import { Camera, Users, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          {/* Logo/Brand */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Camera className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-light tracking-tight text-foreground">
              Gather
            </h1>
            <p className="mt-4 text-xl text-muted-foreground font-light leading-relaxed">
              Share your moments together. Create shared albums for your special events and collect memories from everyone who was there.
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {/* Create Album Card */}
            <Link href="/auth/login?next=/create" className="group">
              <div className="relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Heart className="w-24 h-24 text-primary" />
                </div>
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <Camera className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-medium text-foreground mb-2">
                    Create Album
                  </h2>
                  <p className="text-muted-foreground font-light">
                    Hosting an event? Create a shared album and invite your guests to contribute their photos.
                  </p>
                </div>
              </div>
            </Link>

            {/* Join Album Card */}
            <Link href="/join" className="group">
              <div className="relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Users className="w-24 h-24 text-primary" />
                </div>
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-medium text-foreground mb-2">
                    Join Album
                  </h2>
                  <p className="text-muted-foreground font-light">
                    Have a code? Enter it to view and upload photos to a shared event album.
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* Sign In Link */}
          <div className="mt-12">
            <p className="text-muted-foreground">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-primary hover:underline">
                Sign in
              </Link>
              {" "}to access your albums.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border">
        <p>Gather memories, share moments, cherish forever.</p>
      </footer>
    </main>
  )
}
