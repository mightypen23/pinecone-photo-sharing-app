import { redirect, notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { ShareAlbumContent } from "@/components/share-album-content"

interface ShareAlbumPageProps {
  params: Promise<{ code: string }>
}

export default async function ShareAlbumPage({ params }: ShareAlbumPageProps) {
  const { code } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect(`/auth/login?next=/album/${code}/share`)
  }

  const { data: album, error } = await supabase
    .from("albums")
    .select("*")
    .eq("code", code.toUpperCase())
    .single()

  if (error || !album) {
    notFound()
  }

  // Only the owner can access the share page
  if (album.owner_id !== user.id) {
    redirect(`/album/${code}`)
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <ShareAlbumContent album={album} />
    </main>
  )
}
