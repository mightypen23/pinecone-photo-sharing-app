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

  // First, check if the album exists (this bypasses RLS for SELECT on the code column)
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

  return (
    <AlbumContent 
      album={album} 
      photos={photos || []} 
      isOwner={isOwner}
      userId={user.id}
    />
  )
}
