"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Upload, Camera, Share2, ImageIcon, X, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PhotoUploadModal } from "@/components/photo-upload-modal"
import { PhotoLightbox } from "@/components/photo-lightbox"
import { createClient } from "@/lib/supabase/client"

interface Photo {
  id: string
  blob_pathname: string
  caption: string | null
  created_at: string
  uploader_id: string
  profiles: {
    display_name: string | null
  } | null
}

interface Album {
  id: string
  name: string
  description: string | null
  code: string
  owner_id: string
  created_at: string
}

interface AlbumContentProps {
  album: Album
  photos: Photo[]
  isOwner: boolean
  userId: string
}

export function AlbumContent({ album, photos: initialPhotos, isOwner, userId }: AlbumContentProps) {
  const [photos, setPhotos] = useState(initialPhotos)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null)
  const router = useRouter()

  const handlePhotoUploaded = useCallback((newPhoto: Photo) => {
    setPhotos(prev => [newPhoto, ...prev])
    setShowUploadModal(false)
  }, [])

  const handleDeletePhoto = useCallback(async (photoId: string) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("photos")
      .delete()
      .eq("id", photoId)

    if (!error) {
      setPhotos(prev => prev.filter(p => p.id !== photoId))
      setSelectedPhotoIndex(null)
    }
  }, [])

  const canDeletePhoto = (photo: Photo) => {
    return isOwner || photo.uploader_id === userId
  }

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/dashboard" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>

            <div className="flex items-center gap-2">
              {isOwner && (
                <Button asChild variant="ghost" size="sm">
                  <Link href={`/album/${album.code}/share`}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Link>
                </Button>
              )}
              <Button onClick={() => setShowUploadModal(true)} size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Album Info */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-light tracking-tight text-foreground text-balance">
            {album.name}
          </h1>
          {album.description && (
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              {album.description}
            </p>
          )}
          <div className="mt-4 flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4" />
              {photos.length} {photos.length === 1 ? "photo" : "photos"}
            </span>
            <span className="font-mono tracking-wider bg-muted px-2 py-0.5 rounded">
              {album.code}
            </span>
          </div>
        </div>

        {/* Photos Grid */}
        {photos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                onClick={() => setSelectedPhotoIndex(index)}
                className="group relative aspect-square rounded-xl overflow-hidden bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <Image
                  src={`/api/photos/${encodeURIComponent(photo.blob_pathname)}`}
                  alt={photo.caption || "Photo"}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-2">
                No photos yet
              </h3>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Be the first to upload a photo and start collecting memories from this event.
              </p>
              <Button onClick={() => setShowUploadModal(true)}>
                <Upload className="w-4 h-4 mr-2" />
                Upload First Photo
              </Button>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Upload Modal */}
      {showUploadModal && (
        <PhotoUploadModal
          albumId={album.id}
          onClose={() => setShowUploadModal(false)}
          onPhotoUploaded={handlePhotoUploaded}
        />
      )}

      {/* Photo Lightbox */}
      {selectedPhotoIndex !== null && (
        <PhotoLightbox
          photos={photos}
          currentIndex={selectedPhotoIndex}
          onClose={() => setSelectedPhotoIndex(null)}
          onNavigate={setSelectedPhotoIndex}
          onDelete={handleDeletePhoto}
          canDelete={canDeletePhoto}
        />
      )}
    </main>
  )
}
