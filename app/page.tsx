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
    <main className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/gathering-bg.jpg')] bg-cover bg-center opacity-[0.08]" aria-hidden="true" />
      <div className="absolute -right-24 top-16 size-72 rounded-full bg-accent/20 blur-3xl animate-drift" aria-hidden="true" />
      <div className="absolute -left-32 bottom-20 size-80 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-16 relative z-10">
        <div className="text-center max-w-3xl mx-auto animate-float-in">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground backdrop-blur">
            <span className="size-1.5 rounded-full bg-accent" /> event photo sharing
          </div>
          <div className="mt-8 mb-12">
            <div className="flex items-center justify-center gap-3">
              <Image src="/icon.svg" alt="Gather" width={56} height={56} className="rounded-2xl shadow-lg" />
              <span className="font-serif text-4xl tracking-tight">gather</span>
            </div>
            <h1 className="mt-8 font-serif text-5xl font-medium leading-[1.05] tracking-tight text-foreground md:text-7xl text-balance">
              Every angle of<br /><span className="text-primary">the day.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-lg text-base leading-7 text-muted-foreground md:text-lg">
              One beautiful place for everyone&apos;s photos. Create a shared album, invite your people, and keep the whole story together.
            </p>
          </div>

          <div className="grid gap-4 text-left md:grid-cols-2 md:gap-5">
            {/* Create Album Card */}
            <Link href="/auth/login?next=/create" className="group">
              <div className="relative rounded-2xl border border-border bg-card/90 p-7 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl backdrop-blur">
                <div className="absolute right-5 top-5 size-2 rounded-full bg-accent" />
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-primary mb-5">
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
                  <div className="mt-5 inline-flex items-center text-primary text-sm font-semibold tracking-wide uppercase">
                    Get Started
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Join Album Card */}
            <Link href="/join" className="group">
              <div className="relative rounded-2xl border border-border bg-card/90 p-7 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl backdrop-blur">
                <div className="absolute left-5 top-5 size-2 rounded-full bg-primary" />
                <div className="relative z-10 text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-accent mb-5">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-foreground mb-3">
                    Join Album
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Have a code? Enter it to view and upload photos to a shared event album.
                  </p>
                  <div className="mt-5 inline-flex items-center text-accent text-sm font-semibold tracking-wide uppercase">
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
        <p className="font-serif">pineone — Gather moments, share memories, cherish forever.</p>
      </footer>
    </main>
  )
}
