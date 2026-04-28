"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Upload, Camera, Share2, ImageIcon, Trash2, AlertTriangle, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhotoUploadModal } from "@/components/photo-upload-modal"
import { PhotoLightbox } from "@/components/photo-lightbox"
import { createClient } from "@/lib/supabase/client"

interface Photo {
  id: string
  blob_pathname: string
  blob_url: string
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
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null)
  const router = useRouter()

  const handlePhotosUploaded = useCallback((newPhotos: Photo[]) => {
    setPhotos(prev => [...newPhotos.reverse(), ...prev])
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

  const handleDeleteAlbum = useCallback(async () => {
    setDeleting(true)
    const supabase = createClient()
    
    const { error } = await supabase
      .from("albums")
      .delete()
      .eq("id", album.id)

    if (error) {
      setDeleting(false)
      return
    }

    router.push("/dashboard")
  }, [album.id, router])

  return (
    <main className="min-h-screen pb-24 relative">
      {/* Texture overlay */}
      <div className="fixed inset-0 retro-texture pointer-events-none" />
      
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b-2 border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/dashboard" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm uppercase tracking-wide"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>

            <div className="flex items-center gap-2">
              {isOwner && (
                <>
                  <Button asChild variant="ghost" size="sm" className="uppercase tracking-wider text-xs">
                    <Link href={`/album/${album.code}/share`}>
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Link>
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setShowDeleteModal(true)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="sr-only">Delete Album</span>
                  </Button>
                </>
              )}
              <Button onClick={() => setShowUploadModal(true)} size="sm" className="uppercase tracking-wider text-xs">
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Album Info */}
      <section className="max-w-6xl mx-auto px-4 py-10 relative z-10">
        <div className="text-center mb-10">
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground text-balance italic">
            {album.name}
          </h1>
          <div className="flex items-center justify-center gap-3 mt-3">
            <span className="w-8 h-px bg-border" />
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="w-8 h-px bg-border" />
          </div>
          {album.description && (
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              {album.description}
            </p>
          )}
          <div className="mt-5 flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4" />
              {photos.length} {photos.length === 1 ? "photo" : "photos"}
            </span>
            <span className="font-mono tracking-wider bg-secondary border border-border px-2 py-1 text-xs">
              {album.code}
            </span>
          </div>
        </div>

        {/* Photos Grid - Polaroid Style */}
        {photos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                onClick={() => setSelectedPhotoIndex(index)}
                className="group relative bg-card border-2 border-border p-2 pb-8 polaroid-shadow hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                style={{ transform: `rotate(${(index % 5 - 2) * 1.5}deg)` }}
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <Image
                    src={photo.blob_url}
                    alt={photo.caption || "Photo"}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                {/* Polaroid caption area */}
                <div className="absolute bottom-2 left-2 right-2 text-center">
                  <span className="text-xs text-muted-foreground font-mono truncate block">
                    {photo.profiles?.display_name || "Guest"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-card border-2 border-dashed border-border p-16 text-center polaroid-shadow" style={{ transform: 'rotate(-0.5deg)' }}>
            <div className="w-20 h-20 border-2 border-primary/30 bg-card flex items-center justify-center mx-auto mb-6" style={{ transform: 'rotate(3deg)' }}>
              <Camera className="w-10 h-10 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-medium text-foreground mb-3 italic">
              No photos yet
            </h3>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
              Be the first to upload a photo and start collecting memories from this event.
            </p>
            <Button onClick={() => setShowUploadModal(true)} className="uppercase tracking-widest text-xs">
              <Upload className="w-4 h-4 mr-2" />
              Upload First Photo
            </Button>
          </div>
        )}
      </section>

      {/* Upload Modal */}
      {showUploadModal && (
        <PhotoUploadModal
          albumId={album.id}
          onClose={() => setShowUploadModal(false)}
          onPhotosUploaded={handlePhotosUploaded}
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

      {/* Delete Album Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
            onClick={() => !deleting && setShowDeleteModal(false)}
          />
          <div className="relative bg-card border-2 border-border shadow-xl max-w-md w-full p-8 polaroid-shadow">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 border-2 border-destructive/30 bg-destructive/10 flex items-center justify-center mb-5">
                <AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-foreground mb-3 italic">
                Delete Album
              </h3>
              <p className="text-muted-foreground mb-8">
                Are you sure you want to delete <span className="font-medium text-foreground">{album.name}</span>? 
                This will permanently remove all {photos.length} photos and cannot be undone.
              </p>
              <div className="flex gap-4 w-full">
                <Button
                  variant="outline"
                  className="flex-1 uppercase tracking-wider text-xs border-2"
                  onClick={() => setShowDeleteModal(false)}
                  disabled={deleting}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1 uppercase tracking-wider text-xs"
                  onClick={handleDeleteAlbum}
                  disabled={deleting}
                >
                  {deleting ? "Deleting..." : "Delete"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
