"use client"

import React, { useState, useCallback, useMemo } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { 
  ArrowLeft, 
  Upload, 
  Camera, 
  ImageIcon, 
  Trash2, 
  AlertTriangle,
  Printer,
  QrCode,
  Copy,
  Check,
  Crown
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhotoUploadModal } from "@/components/photo-upload-modal"
import { PhotoLightbox } from "@/components/photo-lightbox"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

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
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null)
  const [copiedCode, setCopiedCode] = useState(false)
  const [activeFilter, setActiveFilter] = useState<"all" | "mine">("all")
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
    toast.success(`Successfully added ${newPhotos.length} ${newPhotos.length === 1 ? "photo" : "photos"} to the album!`)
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
      toast.success("Photo removed")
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
      toast.error("Failed to delete album")
      return
    }

    toast.success("Album deleted")
    router.push("/dashboard")
  }, [album.id, router])

  const copyCode = () => {
    navigator.clipboard.writeText(album.code)
    setCopiedCode(true)
    toast.success(`Album code ${album.code} copied!`)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  // Filtered photos
  const filteredPhotos = useMemo(() => {
    if (activeFilter === "mine") {
      return photos.filter(p => p.uploader_id === userId)
    }
    return photos
  }, [photos, activeFilter, userId])

  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#141414] pb-24 relative flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#faf9f5]/90 backdrop-blur-md border-b border-[#e5dfd3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link 
              href="/dashboard" 
              className="inline-flex items-center gap-1.5 text-xs uppercase font-mono font-medium text-[#6e675e] hover:text-[#141414] transition-colors px-2.5 py-1.5 rounded-lg hover:bg-[#e5dfd3]/40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <div className="h-4 w-px bg-[#e5dfd3] hidden sm:block" />
            <span className="font-serif text-sm sm:text-base font-medium text-[#141414] line-clamp-1 max-w-[200px] sm:max-w-xs">
              {album.name}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Print Invitation Button */}
            <Button asChild variant="outline" size="sm" className="h-9 px-3 border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb] text-xs font-medium rounded-xl">
              <Link href={`/album/${album.code}/share`}>
                <Printer className="w-4 h-4 mr-1.5 text-[#f95c4b]" />
                <span className="hidden sm:inline">Print Invitation</span>
              </Link>
            </Button>

            {/* Upload Action */}
            <Button 
              onClick={() => setShowUploadModal(true)} 
              size="sm" 
              className="h-9 px-4 bg-[#f95c4b] hover:bg-[#e54b3a] text-white text-xs font-medium rounded-xl shadow-xs hover:shadow-md transition-all"
            >
              <Upload className="w-3.5 h-3.5 mr-1.5" />
              Upload Photos
            </Button>

            {/* Delete Album (Owner only) */}
            {isOwner && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowDeleteModal(true)}
                className="h-9 w-9 p-0 text-[#e03828] hover:text-[#e03828] hover:bg-[#e03828]/10 rounded-xl"
                title="Delete Album"
              >
                <Trash2 className="w-4 h-4" />
                <span className="sr-only">Delete Album</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Album Info Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 text-center w-full">
        <div className="max-w-2xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#e5dfd3] text-xs font-mono text-[#141414] mb-4 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#f95c4b]" />
            <span>Event Photo Vault</span>
          </div>

          {/* Title */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#141414] text-balance">
            {album.name}
          </h1>

          {/* Description */}
          {album.description && (
            <p className="mt-4 text-sm sm:text-base text-[#6e675e] leading-relaxed max-w-lg mx-auto">
              {album.description}
            </p>
          )}

          {/* Metadata Row */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-[#6e675e]">
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-[#e5dfd3] shadow-2xs font-medium text-[#141414]">
              <ImageIcon className="w-3.5 h-3.5 text-[#f95c4b]" />
              {photos.length} {photos.length === 1 ? "photo" : "photos"}
            </span>

            {/* Click-to-copy code pill */}
            <button
              onClick={copyCode}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-[#f5f1eb] px-3.5 py-1.5 rounded-full border border-[#e5dfd3] shadow-2xs font-mono font-semibold text-[#141414] transition-colors"
              title="Click to copy album code"
            >
              <QrCode className="w-3.5 h-3.5 text-[#f95c4b]" />
              <span>CODE:</span>
              <span className="font-bold text-[#f95c4b]">{album.code}</span>
              {copiedCode ? <Check className="w-3 h-3 text-emerald-600 ml-0.5" /> : <Copy className="w-3 h-3 text-[#6e675e] ml-0.5" />}
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Header & Minimal Filter */}
      {photos.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-6 w-full">
          <div className="flex items-center justify-between pb-4 border-b border-[#e5dfd3]">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  activeFilter === "all"
                    ? "bg-[#000000] text-white shadow-xs"
                    : "text-[#6e675e] hover:text-[#141414] hover:bg-white"
                }`}
              >
                All Photos ({photos.length})
              </button>
              <button
                onClick={() => setActiveFilter("mine")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  activeFilter === "mine"
                    ? "bg-[#000000] text-white shadow-xs"
                    : "text-[#6e675e] hover:text-[#141414] hover:bg-white"
                }`}
              >
                My Uploads ({photos.filter(p => p.uploader_id === userId).length})
              </button>
            </div>

            <span className="text-xs text-[#6e675e] hidden sm:inline">
              Click any photo to view full resolution
            </span>
          </div>
        </section>
      )}

      {/* Main Gallery Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 flex-1 w-full">
        {filteredPhotos.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {filteredPhotos.map((photo, index) => {
              const originalIndex = photos.findIndex(p => p.id === photo.id)
              const isHostPhoto = photo.uploader_id === album.owner_id
              
              return (
                <div
                  key={photo.id}
                  className="group relative bg-white rounded-2xl border border-[#e5dfd3] overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  {/* Clickable Image Thumbnail */}
                  <button
                    onClick={() => setSelectedPhotoIndex(originalIndex !== -1 ? originalIndex : index)}
                    className="block w-full focus:outline-none focus:ring-2 focus:ring-[#f95c4b] rounded-t-2xl"
                  >
                    <div className="relative aspect-square overflow-hidden bg-[#141414]">
                      <Image
                        src={photo.blob_url}
                        alt={photo.caption || "Event photo"}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      />
                    </div>
                  </button>

                  {/* Card Editorial Footer */}
                  <div className="p-2.5 bg-white flex items-center justify-between gap-2 border-t border-[#f5f1eb]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-5 h-5 rounded-full bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center text-[10px] font-semibold text-[#141414] shrink-0">
                        {photo.profiles?.display_name?.charAt(0).toUpperCase() || "G"}
                      </div>
                      <span className="text-xs text-[#6e675e] font-medium truncate">
                        {photo.profiles?.display_name || "Guest"}
                      </span>
                    </div>

                    {isHostPhoto && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-[#faf9f5] text-[#f95c4b] border border-[#e5dfd3] shrink-0">
                        <Crown className="w-2.5 h-2.5" />
                        Host
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl border-2 border-dashed border-[#e5dfd3] p-12 sm:p-16 text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center mx-auto mb-5">
              <Camera className="w-8 h-8 text-[#f95c4b]" />
            </div>
            <h3 className="font-serif text-2xl font-medium text-[#141414] mb-2">
              {activeFilter !== "all" ? "No photos in this view" : "No photos yet"}
            </h3>
            <p className="text-sm text-[#6e675e] max-w-sm mx-auto mb-8 leading-relaxed">
              {activeFilter !== "all" 
                ? "Switch back to 'All Photos' to view guest contributions." 
                : "Be the first to upload a photo and start collecting memories from this event."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button 
                onClick={() => setShowUploadModal(true)} 
                className="bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl h-11 px-6 shadow-xs hover:shadow-md transition-all"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload First Photo
              </Button>
              <Button asChild variant="outline" className="border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb] rounded-xl h-11 px-5">
                <Link href={`/album/${album.code}/share`}>
                  <QrCode className="w-4 h-4 mr-2 text-[#f95c4b]" />
                  Get Table QR Sign
                </Link>
              </Button>
            </div>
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

      {/* Delete Album Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => !deleting && setShowDeleteModal(false)}
          />
          <div className="relative bg-white border border-[#e5dfd3] shadow-2xl rounded-3xl max-w-md w-full p-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-7 h-7 text-[#e03828]" />
            </div>
            <h3 className="font-serif text-2xl font-medium text-[#141414] mb-2">
              Delete This Album?
            </h3>
            <p className="text-sm text-[#6e675e] mb-6 leading-relaxed">
              Are you sure you want to permanently delete <strong className="text-[#141414]">{album.name}</strong>? All {photos.length} photos and guest contributions will be deleted immediately. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-11 border-[#e5dfd3] text-[#141414] rounded-xl hover:bg-[#f5f1eb]"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                className="flex-1 h-11 bg-[#e03828] hover:bg-[#c92f20] text-white rounded-xl"
                onClick={handleDeleteAlbum}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Permanently Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
