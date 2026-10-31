"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Upload, Camera, Share2, ImageIcon, Trash2, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhotoUploadModal } from "@/components/photo-upload-modal"
import { PhotoLightbox } from "@/components/photo-lightbox"
import { PhotoActions } from "@/components/photo-actions"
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
  likes_count: number
  is_liked: boolean
  is_favorited: boolean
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

  const handlePhotosUploaded = useCallback((newPhotos: any[]) => {
    const enriched = newPhotos.map(p => ({
      ...p,
      likes_count: 0,
      is_liked: false,
      is_favorited: false,
    }))
    setPhotos(prev => [...enriched.reverse(), ...prev])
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

  const handlePhotoUpdate = useCallback((photoId: string, update: { is_liked: boolean; is_favorited: boolean; likes_count: number }) => {
    setPhotos(prev => prev.map(p => 
      p.id === photoId ? { ...p, ...update } : p
    ))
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
    <main className="min-h-screen pb-24 relative overflow-hidden bg-[url('/images/gathering-bg.jpg')] bg-cover bg-fixed bg-center before:absolute before:inset-0 before:bg-background/90 before:content-['']">
      <div className="fixed -right-24 top-24 size-72 rounded-full bg-accent/15 blur-3xl animate-drift pointer-events-none" />
      
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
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
              <Button onClick={() => setShowUploadModal(true)} size="sm" className="uppercase tracking-wider text-xs bg-gradient-to-r from-[var(--coral)] to-[var(--rose)] hover:opacity-90 border-0">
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
          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="w-6 h-1 rounded-full bg-[var(--coral)]" />
            <span className="w-6 h-1 rounded-full bg-[var(--goldenrod)]" />
            <span className="w-6 h-1 rounded-full bg-[var(--teal)]" />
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {photos.map((photo, index) => {
              const colors = ['var(--coral)', 'var(--teal)', 'var(--goldenrod)', 'var(--rose)', 'var(--lavender)']
              const borderColor = colors[index % colors.length]
              return (
                <div
                  key={photo.id}
                  className="group relative bg-card border border-border p-1.5 pb-7 photo-card hover:-translate-y-1 transition-all duration-300 rounded-xl"
                  style={{ 
                    transform: `rotate(${(index % 5 - 2) * 1.5}deg)`,
                    borderBottomColor: borderColor,
                    borderBottomWidth: '4px'
                  }}
                >
                  <PhotoActions
                    photoId={photo.id}
                    userId={userId}
                    initialLiked={photo.is_liked}
                    initialFavorited={photo.is_favorited}
                    initialLikesCount={photo.likes_count}
                    onUpdate={(data) => handlePhotoUpdate(photo.id, data)}
                  />
                  <button
                    onClick={() => setSelectedPhotoIndex(index)}
                    className="block w-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    <div className="relative aspect-square overflow-hidden bg-muted rounded">
                      <Image
                        src={photo.blob_url}
                        alt={photo.caption || "Photo"}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                    </div>
                    {/* Polaroid caption area */}
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-center gap-1.5">
                      <span className="text-xs text-muted-foreground font-mono truncate">
                        {photo.profiles?.display_name || "Guest"}
                      </span>
                      {photo.uploader_id === album.owner_id && (
                        <span className="inline-flex items-center text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-[var(--goldenrod)] text-white shrink-0">
                          Host
                        </span>
                      )}
                    </div>
                  </button>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="bg-card border-2 border-dashed border-border p-16 text-center polaroid-shadow rounded-xl" style={{ transform: 'rotate(-0.5deg)' }}>
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--coral)] via-[var(--goldenrod)] to-[var(--teal)] flex items-center justify-center mx-auto mb-6 shadow-lg">
              <div className="w-16 h-16 rounded-full bg-card flex items-center justify-center">
                <Camera className="w-8 h-8 text-[var(--coral)]" />
              </div>
            </div>
            <h3 className="font-serif text-2xl font-medium text-foreground mb-3 italic">
              No photos yet
            </h3>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
              Be the first to upload a photo and start collecting memories from this event.
            </p>
            <Button onClick={() => setShowUploadModal(true)} className="uppercase tracking-widest text-xs bg-gradient-to-r from-[var(--coral)] to-[var(--rose)] hover:opacity-90 border-0">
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
          userId={userId}
          ownerId={album.owner_id}
          onPhotoUpdate={handlePhotoUpdate}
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
