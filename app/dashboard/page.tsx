import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Plus, Camera, ImageIcon, Users, Crown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SignOutButton } from "@/components/sign-out-button"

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

  const joinedAlbums = memberAlbums?.map(m => m.album).filter(Boolean) || []

  const displayName = profile?.display_name || user.email?.split("@")[0] || "User"

  return (
    <main className="min-h-screen relative">
      {/* Texture overlay */}
      <div className="fixed inset-0 retro-texture pointer-events-none" />
      
      {/* Header */}
      <header className="border-b-2 border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-primary/30 bg-card flex items-center justify-center" style={{ transform: 'rotate(-2deg)' }}>
                <Camera className="w-5 h-5 text-primary" />
              </div>
              <span className="font-serif text-2xl font-medium italic">Gather</span>
            </Link>

            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:block font-medium">
                {displayName}
              </span>
              <SignOutButton />
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-10 relative z-10">
        {/* Welcome Section */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground italic">
            Welcome back, {displayName}
          </h1>
          <div className="flex items-center justify-center md:justify-start gap-3 mt-3">
            <span className="w-8 h-px bg-border" />
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="w-8 h-px bg-border" />
          </div>
          <p className="mt-4 text-muted-foreground">
            Manage your photo albums and memories
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4 mb-12">
          <Button asChild className="h-11 px-6 uppercase tracking-widest text-xs font-medium">
            <Link href="/create">
              <Plus className="w-4 h-4 mr-2" />
              Create Album
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-11 px-6 uppercase tracking-widest text-xs font-medium border-2">
            <Link href="/join">
              <Users className="w-4 h-4 mr-2" />
              Join Album
            </Link>
          </Button>
        </div>

        {/* My Albums Section */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <Crown className="w-5 h-5 text-primary" />
            <h2 className="font-serif text-2xl font-medium italic">My Albums</h2>
            <span className="text-sm text-muted-foreground bg-secondary px-2 py-0.5 border border-border">
              {ownedAlbums?.length || 0}
            </span>
          </div>

          {ownedAlbums && ownedAlbums.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ownedAlbums.map((album, index) => (
                <AlbumCard 
                  key={album.id} 
                  album={album} 
                  isOwner={true}
                  rotation={index % 3 === 0 ? -1 : index % 3 === 1 ? 0.5 : -0.5}
                />
              ))}
            </div>
          ) : (
            <div className="bg-card border-2 border-dashed border-border p-12 text-center">
              <div className="w-16 h-16 border-2 border-primary/30 bg-card flex items-center justify-center mx-auto mb-5" style={{ transform: 'rotate(-3deg)' }}>
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-2 italic">
                No albums yet
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Create your first album to start collecting memories
              </p>
              <Button asChild size="sm" className="uppercase tracking-widest text-xs">
                <Link href="/create">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Album
                </Link>
              </Button>
            </div>
          )}
        </section>

        {/* Joined Albums Section */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Users className="w-5 h-5 text-primary" />
            <h2 className="font-serif text-2xl font-medium italic">Joined Albums</h2>
            <span className="text-sm text-muted-foreground bg-secondary px-2 py-0.5 border border-border">
              {joinedAlbums.length}
            </span>
          </div>

          {joinedAlbums.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {joinedAlbums.map((album: any, index: number) => (
                <AlbumCard 
                  key={album.id} 
                  album={album} 
                  isOwner={false}
                  rotation={index % 3 === 0 ? 0.5 : index % 3 === 1 ? -1 : 0}
                />
              ))}
            </div>
          ) : (
            <div className="bg-card border-2 border-dashed border-border p-12 text-center">
              <div className="w-16 h-16 border-2 border-primary/30 bg-card flex items-center justify-center mx-auto mb-5" style={{ transform: 'rotate(3deg)' }}>
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-2 italic">
                No joined albums
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Enter a code to join an album from an event
              </p>
              <Button asChild size="sm" variant="outline" className="uppercase tracking-widest text-xs border-2">
                <Link href="/join">
                  <Users className="w-4 h-4 mr-2" />
                  Join Album
                </Link>
              </Button>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

interface AlbumCardProps {
  album: {
    id: string
    name: string
    description: string | null
    code: string
    created_at: string
    photos: { count: number }[]
    members: { count: number }[]
  }
  isOwner: boolean
  rotation?: number
}

function AlbumCard({ album, isOwner, rotation = 0 }: AlbumCardProps) {
  const photoCount = album.photos?.[0]?.count || 0
  const memberCount = album.members?.[0]?.count || 0

  return (
    <Link href={`/album/${album.code}`}>
      <div 
        className="h-full bg-card border-2 border-border hover:border-primary/50 transition-all duration-300 group polaroid-shadow hover:shadow-xl p-5"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-serif text-lg font-medium line-clamp-1 group-hover:text-primary transition-colors italic">
            {album.name}
          </h3>
          {isOwner && (
            <Crown className="w-4 h-4 text-accent shrink-0 ml-2" />
          )}
        </div>
        {album.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {album.description}
          </p>
        )}
        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-3 border-t border-border">
          <span className="inline-flex items-center gap-1.5">
            <ImageIcon className="w-4 h-4" />
            {photoCount}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            {memberCount + 1}
          </span>
          <span className="font-mono text-xs bg-secondary px-2 py-1 border border-border ml-auto">
            {album.code}
          </span>
        </div>
      </div>
    </Link>
  )
}
