import { redirect, notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AlbumContent } from "@/components/album-content"

interface AlbumPageProps {
  params: Promise<{ code: string }>
}

export default async function AlbumPage({ params }: AlbumPageProps) {
  const { code } = await params
  const upperCode = code.toUpperCase()
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // First, check if the album exists
  const { data: album, error } = await supabase
    .from("albums")
    .select("*")
    .eq("code", upperCode)
    .single()

  if (error || !album) {
    notFound()
  }

  // If user is not logged in, redirect to login with return URL
  if (!user) {
    redirect(`/auth/login?next=/album/${upperCode}`)
  }

  const isOwner = album.owner_id === user.id

  // Check if user is a member
  const { data: membership } = await supabase
    .from("album_members")
    .select("id")
    .eq("album_id", album.id)
    .eq("user_id", user.id)
    .single()

  const isMember = !!membership

  // If not owner and not member, auto-join the album
  if (!isOwner && !isMember) {
    await supabase
      .from("album_members")
      .insert({
        album_id: album.id,
        user_id: user.id,
      })
  }

  // Fetch photos
  const { data: photos } = await supabase
    .from("photos")
    .select("id, blob_pathname, blob_url, caption, created_at, uploader_id, profiles!photos_uploader_id_profiles_fkey(display_name)")
    .eq("album_id", album.id)
    .order("created_at", { ascending: false })

  const photoIds = (photos || []).map(p => p.id)

  // Fetch all likes for these photos
  const { data: allLikes } = photoIds.length > 0 
    ? await supabase
        .from("photo_likes")
        .select("photo_id, user_id")
        .in("photo_id", photoIds)
    : { data: [] }

  // Fetch user's favorites
  const { data: userFavorites } = photoIds.length > 0
    ? await supabase
        .from("photo_favorites")
        .select("photo_id")
        .eq("user_id", user.id)
        .in("photo_id", photoIds)
    : { data: [] }

  const favoritedSet = new Set((userFavorites || []).map(f => f.photo_id))
  
  // Build like counts and user-liked map
  const likeCounts: Record<string, number> = {}
  const likedByUser = new Set<string>()
  ;(allLikes || []).forEach(like => {
    likeCounts[like.photo_id] = (likeCounts[like.photo_id] || 0) + 1
    if (like.user_id === user.id) {
      likedByUser.add(like.photo_id)
    }
  })

  const enrichedPhotos = (photos || []).map((photo: any) => ({
    ...photo,
    profiles: Array.isArray(photo.profiles) ? (photo.profiles[0] || null) : photo.profiles,
    likes_count: likeCounts[photo.id] || 0,
    is_liked: likedByUser.has(photo.id),
    is_favorited: favoritedSet.has(photo.id),
  }))

  return (
    <AlbumContent 
      album={album} 
      photos={enrichedPhotos} 
      isOwner={isOwner}
      userId={user.id}
    />
  )
}
