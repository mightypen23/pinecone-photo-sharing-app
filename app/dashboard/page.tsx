import { redirect } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { createClient } from "@/lib/supabase/server"
import { Plus, Camera, ImageIcon, Users, BookOpen, Bookmark } from "lucide-react"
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

  // Fetch user's favorite photos
  const { data: favoritePhotos } = await supabase
    .from("photo_favorites")
    .select(`
      created_at,
      photo:photos(
        id,
        blob_url,
        caption,
        album_id,
        album:albums(code, name)
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(12)

  const favorites = (favoritePhotos || [])
    .map((f: any) => f.photo)
    .filter(Boolean)

  const displayName = profile?.display_name || user.email?.split("@")[0] || "User"

  return (
    <main className="min-h-screen relative overflow-hidden bg-[url('/images/gathering-bg.jpg')] bg-cover bg-fixed bg-center before:absolute before:inset-0 before:bg-background/90 before:content-['']">
      {/* Header */}
      <header className="border-b border-border bg-background/85 sticky top-0 z-40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-3">
              <Image 
                src="/icon.svg" 
                alt="pineone" 
                width={40} 
                height={40}
                className="drop-shadow-sm"
              />
              <span className="font-serif text-lg font-medium text-foreground hidden sm:inline">pineone</span>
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
      <div className="max-w-6xl mx-auto px-4 py-12 relative z-10">
        {/* Welcome Section */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-foreground">
            Welcome back, <span className="text-[var(--teal)]">{displayName}</span>
          </h1>
          <div className="flex items-center justify-center md:justify-start gap-2 mt-3">
            <span className="w-6 h-1 rounded-full bg-[var(--teal)]" />
            <span className="w-6 h-1 rounded-full bg-[var(--sage)]" />
            <span className="w-6 h-1 rounded-full bg-[var(--tan)]" />
          </div>
          <p className="mt-4 text-muted-foreground">
            Manage your photo albums and memories
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4 mb-12">
          <Button asChild className="h-11 px-6 uppercase tracking-widest text-xs font-medium bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white border-0">
            <Link href="/create">
              <Plus className="w-4 h-4 mr-2" />
              Create Album
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-11 px-6 uppercase tracking-widest text-xs font-medium border-2 border-[var(--sage)] hover:bg-[var(--sage)]/5 text-[var(--sage)]">
            <Link href="/join">
              <Users className="w-4 h-4 mr-2" />
              Join Album
            </Link>
          </Button>
        </div>

        {/* Favorites Section */}
        {favorites.length > 0 && (
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-8">
              <Bookmark className="w-5 h-5 text-[var(--goldenrod)] fill-[var(--goldenrod)]" />
              <h2 className="font-serif text-2xl font-medium italic">Favorite Pictures</h2>
              <span className="text-sm text-muted-foreground bg-secondary px-2 py-0.5 border border-border rounded">
                {favorites.length}
              </span>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
              {favorites.map((photo: any, index: number) => (
                <Link
                  key={photo.id}
                  href={`/album/${photo.album?.code}`}
                  className="group relative bg-card border-2 border-border p-1.5 polaroid-shadow hover:shadow-xl transition-all duration-300 rounded-lg hover:-translate-y-1"
                  style={{ 
                    transform: `rotate(${(index % 3 - 1) * 1.5}deg)`,
                    borderBottomColor: 'var(--goldenrod)',
                    borderBottomWidth: '3px'
                  }}
                >
                  <div className="relative aspect-square overflow-hidden bg-muted rounded">
                    <Image
                      src={photo.blob_url}
                      alt={photo.caption || "Favorite photo"}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                    />
                    <div className="absolute top-1.5 right-1.5">
                      <div className="w-6 h-6 rounded-full bg-[var(--goldenrod)] flex items-center justify-center shadow-md">
                        <Bookmark className="w-3 h-3 fill-white text-white" />
                      </div>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] text-white font-medium truncate block">
                        {photo.album?.name}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* My Albums Section */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-5 h-5 text-[var(--teal)]" />
            <h2 className="font-serif text-2xl font-medium">My Albums</h2>
            <span className="text-sm text-muted-foreground bg-secondary px-2 py-0.5 border border-border rounded">
              {ownedAlbums?.length || 0}
            </span>
          </div>

          {ownedAlbums && ownedAlbums.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ownedAlbums.map((album, index) => (
                <AlbumCard 
                  key={album.id} 
                  album={album} 
                  isOwner={true}
                  rotation={index % 3 === 0 ? -1 : index % 3 === 1 ? 0.5 : -0.5}
                  colorIndex={index}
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
            <Users className="w-5 h-5 text-[var(--teal)]" />
            <h2 className="font-serif text-2xl font-medium italic">Joined Albums</h2>
            <span className="text-sm text-muted-foreground bg-secondary px-2 py-0.5 border border-border rounded">
              {joinedAlbums.length}
            </span>
          </div>

          {joinedAlbums.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {joinedAlbums.map((album: any, index: number) => (
                <AlbumCard 
                  key={album.id} 
                  album={album} 
                  isOwner={false}
                  rotation={index % 3 === 0 ? 0.5 : index % 3 === 1 ? -1 : 0}
                  colorIndex={index + 2}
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
  colorIndex?: number
}

const cardColors = [
  { border: 'var(--teal)', bg: 'var(--teal)' },
  { border: 'var(--sage)', bg: 'var(--sage)' },
  { border: 'var(--tan)', bg: 'var(--tan)' },
  { border: 'var(--green)', bg: 'var(--green)' },
  { border: 'var(--teal-dark)', bg: 'var(--teal-dark)' },
]

function AlbumCard({ album, isOwner, rotation = 0, colorIndex = 0 }: AlbumCardProps) {
  const photoCount = album.photos?.[0]?.count || 0
  const memberCount = album.members?.[0]?.count || 0
  const color = cardColors[colorIndex % cardColors.length]

  return (
    <Link href={`/album/${album.code}`}>
      <div 
        className="h-full bg-card border-2 border-border hover:shadow-xl transition-all duration-300 group polaroid-shadow rounded-xl p-5 relative overflow-hidden hover:-translate-y-1"
        style={{ 
          transform: `rotate(${rotation}deg)`,
          borderLeftWidth: '4px',
          borderLeftColor: color.border
        }}
      >
        <div className="absolute top-0 right-0 w-16 h-16 -mr-8 -mt-8 rounded-full opacity-20" style={{ backgroundColor: color.bg }} />
        <div className="flex items-start justify-between mb-3 relative">
          <h3 className="font-serif text-lg font-medium line-clamp-1 group-hover:text-primary transition-colors italic">
            {album.name}
          </h3>
          {isOwner && (
            <BookOpen className="w-4 h-4 text-[var(--teal)] shrink-0 ml-2" />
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
          <span className="font-mono text-xs px-2 py-1 rounded ml-auto" style={{ backgroundColor: `color-mix(in oklch, ${color.bg} 15%, transparent)` }}>
            {album.code}
          </span>
        </div>
      </div>
    </Link>
  )
}
