import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { PineconeLogo } from "@/components/pinecone-logo"
import { SignOutButton } from "@/components/sign-out-button"
import { DashboardAlbumGrid } from "@/components/dashboard-album-grid"
import { Plus, QrCode } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", user.id)
    .single()

  // Fetch albums created by user
  const { data: ownedAlbums } = await supabase
    .from("albums")
    .select(`
      *,
      photos:photos(count),
      members:album_members(count)
    `)
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false })

  // Fetch albums joined by user
  const { data: memberAlbums } = await supabase
    .from("album_members")
    .select(`
      album:albums(
        *,
        photos:photos(count),
        members:album_members(count)
      )
    `)
    .eq("user_id", user.id)
    .order("joined_at", { ascending: false })

  const joinedAlbums = (memberAlbums?.map((m: any) => m.album).filter(Boolean) || []) as any[]

  const displayName = profile?.display_name || user.email?.split("@")[0] || "Host"

  return (
    <main className="min-h-screen bg-[#faf9f5] text-[#141414] flex flex-col">
      {/* Dashboard Header */}
      <header className="sticky top-0 z-40 bg-[#faf9f5]/90 backdrop-blur-md border-b border-[#e5dfd3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <PineconeLogo size="sm" href="/dashboard" />
          </div>

          <div className="flex items-center gap-3">
            <Button asChild size="sm" variant="ghost" className="text-xs font-medium text-[#141414] hover:bg-[#e5dfd3]/40">
              <Link href="/join">
                <QrCode className="w-4 h-4 mr-1.5 text-[#f95c4b]" />
                Join Album
              </Link>
            </Button>

            <Button asChild size="sm" className="bg-[#f95c4b] hover:bg-[#e54b3a] text-white text-xs font-medium rounded-xl shadow-2xs hover:shadow-xs transition-all">
              <Link href="/create">
                <Plus className="w-3.5 h-3.5 mr-1" />
                New Event
              </Link>
            </Button>

            <div className="h-5 w-px bg-[#e5dfd3] mx-1" />

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#000000] text-[#f95c4b] font-serif text-sm font-semibold flex items-center justify-center">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <span className="text-xs font-medium text-[#141414] hidden sm:inline max-w-[120px] truncate">
                {displayName}
              </span>
            </div>

            <SignOutButton />
          </div>
        </div>
      </header>

      {/* Main Studio Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <DashboardAlbumGrid
          ownedAlbums={ownedAlbums || []}
          joinedAlbums={joinedAlbums}
          displayName={displayName}
        />
      </div>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-[#e5dfd3] text-xs text-[#6e675e] text-center">
        <p className="font-serif text-sm text-[#141414]">pinecone</p>
        <p className="mt-1">The effortless high-resolution collective event vault.</p>
      </footer>
    </main>
  )
}
