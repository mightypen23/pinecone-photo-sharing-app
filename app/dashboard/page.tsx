import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Plus, Camera, ImageIcon, Users, Crown, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                <Camera className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xl font-medium">Gather</span>
            </Link>

            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:block">
                {displayName}
              </span>
              <SignOutButton />
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-light tracking-tight text-foreground">
            Welcome back, {displayName}
          </h1>
          <p className="mt-2 text-muted-foreground">
            Manage your photo albums and memories
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3 mb-10">
          <Button asChild>
            <Link href="/create">
              <Plus className="w-4 h-4 mr-2" />
              Create Album
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/join">
              <Users className="w-4 h-4 mr-2" />
              Join Album
            </Link>
          </Button>
        </div>

        {/* My Albums Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Crown className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-medium">My Albums</h2>
            <span className="text-sm text-muted-foreground">
              ({ownedAlbums?.length || 0})
            </span>
          </div>

          {ownedAlbums && ownedAlbums.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ownedAlbums.map((album) => (
                <AlbumCard 
                  key={album.id} 
                  album={album} 
                  isOwner={true}
                />
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-medium text-foreground mb-2">
                  No albums yet
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Create your first album to start collecting memories
                </p>
                <Button asChild size="sm">
                  <Link href="/create">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Album
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Joined Albums Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-medium">Joined Albums</h2>
            <span className="text-sm text-muted-foreground">
              ({joinedAlbums.length})
            </span>
          </div>

          {joinedAlbums.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {joinedAlbums.map((album: any) => (
                <AlbumCard 
                  key={album.id} 
                  album={album} 
                  isOwner={false}
                />
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-medium text-foreground mb-2">
                  No joined albums
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Enter a code to join an album from an event
                </p>
                <Button asChild size="sm" variant="outline">
                  <Link href="/join">
                    <Users className="w-4 h-4 mr-2" />
                    Join Album
                  </Link>
                </Button>
              </CardContent>
            </Card>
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
}

function AlbumCard({ album, isOwner }: AlbumCardProps) {
  const photoCount = album.photos?.[0]?.count || 0
  const memberCount = album.members?.[0]?.count || 0

  return (
    <Link href={`/album/${album.code}`}>
      <Card className="h-full hover:border-primary/30 transition-colors group">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg font-medium line-clamp-1 group-hover:text-primary transition-colors">
              {album.name}
            </CardTitle>
            {isOwner && (
              <Crown className="w-4 h-4 text-accent-foreground/50 shrink-0" />
            )}
          </div>
          {album.description && (
            <CardDescription className="line-clamp-2">
              {album.description}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4" />
              {photoCount}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              {memberCount + 1}
            </span>
            <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
              {album.code}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
