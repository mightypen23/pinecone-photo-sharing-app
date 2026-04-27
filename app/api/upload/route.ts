import { type NextRequest, NextResponse } from "next/server"
import { put } from "@vercel/blob"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const albumId = formData.get("albumId") as string
    const caption = formData.get("caption") as string

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    if (!albumId) {
      return NextResponse.json({ error: "No album ID provided" }, { status: 400 })
    }

    // Verify user has access to this album
    const { data: album } = await supabase
      .from("albums")
      .select("id, owner_id")
      .eq("id", albumId)
      .single()

    if (!album) {
      return NextResponse.json({ error: "Album not found" }, { status: 404 })
    }

    const isOwner = album.owner_id === user.id
    
    if (!isOwner) {
      const { data: membership } = await supabase
        .from("album_members")
        .select("id")
        .eq("album_id", albumId)
        .eq("user_id", user.id)
        .single()

      if (!membership) {
        return NextResponse.json({ error: "Not a member of this album" }, { status: 403 })
      }
    }

    // Generate unique filename
    const timestamp = Date.now()
    const extension = file.name.split(".").pop() || "jpg"
    const filename = `albums/${albumId}/${timestamp}-${Math.random().toString(36).slice(2)}.${extension}`

    // Upload to Vercel Blob (public - accessible via URL)
    const blob = await put(filename, file, {
      access: "public",
    })

    // Save photo record to database
    const { data: photo, error: dbError } = await supabase
      .from("photos")
      .insert({
        album_id: albumId,
        uploader_id: user.id,
        blob_pathname: blob.pathname,
        blob_url: blob.url,
        caption: caption || null,
      })
      .select("*, profiles!photos_uploader_id_profiles_fkey(display_name)")
      .single()

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 })
    }

    return NextResponse.json(photo)
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
