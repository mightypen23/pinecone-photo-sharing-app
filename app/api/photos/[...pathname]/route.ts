import { type NextRequest, NextResponse } from "next/server"
import { get } from "@vercel/blob"
import { createClient } from "@/lib/supabase/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ pathname: string[] }> }
) {
  try {
    const { pathname: pathnameParts } = await params
    const pathname = pathnameParts.join("/")

    if (!pathname) {
      return new NextResponse("Not found", { status: 404 })
    }

    // Verify user is authenticated
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    // Get the photo record to verify access
    const { data: photo } = await supabase
      .from("photos")
      .select("album_id")
      .eq("blob_pathname", pathname)
      .single()

    if (!photo) {
      return new NextResponse("Not found", { status: 404 })
    }

    // Verify user has access to the album
    const { data: album } = await supabase
      .from("albums")
      .select("owner_id")
      .eq("id", photo.album_id)
      .single()

    if (!album) {
      return new NextResponse("Not found", { status: 404 })
    }

    const isOwner = album.owner_id === user.id

    if (!isOwner) {
      const { data: membership } = await supabase
        .from("album_members")
        .select("id")
        .eq("album_id", photo.album_id)
        .eq("user_id", user.id)
        .single()

      if (!membership) {
        return new NextResponse("Forbidden", { status: 403 })
      }
    }

    // Fetch the blob
    const result = await get(pathname, {
      access: "private",
      ifNoneMatch: request.headers.get("if-none-match") ?? undefined,
    })

    if (!result) {
      return new NextResponse("Not found", { status: 404 })
    }

    // Blob hasn't changed
    if (result.statusCode === 304) {
      return new NextResponse(null, {
        status: 304,
        headers: {
          ETag: result.blob.etag,
          "Cache-Control": "private, no-cache",
        },
      })
    }

    return new NextResponse(result.stream, {
      headers: {
        "Content-Type": result.blob.contentType,
        ETag: result.blob.etag,
        "Cache-Control": "private, max-age=31536000",
      },
    })
  } catch (error) {
    console.error("Error serving photo:", error)
    return new NextResponse("Internal error", { status: 500 })
  }
}
