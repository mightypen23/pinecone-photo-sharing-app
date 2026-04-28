"use client"

import { useEffect, useCallback } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Trash2, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhotoActions } from "@/components/photo-actions"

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

interface PhotoLightboxProps {
  photos: Photo[]
  currentIndex: number
  onClose: () => void
  onNavigate: (index: number) => void
  onDelete: (photoId: string) => void
  canDelete: (photo: Photo) => boolean
  userId: string
  ownerId?: string
  onPhotoUpdate: (photoId: string, update: { is_liked: boolean; is_favorited: boolean; likes_count: number }) => void
}

export function PhotoLightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
  onDelete,
  canDelete,
  userId,
  ownerId,
  onPhotoUpdate,
}: PhotoLightboxProps) {
  const photo = photos[currentIndex]
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex < photos.length - 1

  const handlePrev = useCallback(() => {
    if (hasPrev) onNavigate(currentIndex - 1)
  }, [currentIndex, hasPrev, onNavigate])

  const handleNext = useCallback(() => {
    if (hasNext) onNavigate(currentIndex + 1)
  }, [currentIndex, hasNext, onNavigate])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case "Escape":
        onClose()
        break
      case "ArrowLeft":
        handlePrev()
        break
      case "ArrowRight":
        handleNext()
        break
    }
  }, [onClose, handlePrev, handleNext])

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [handleKeyDown])

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this photo?")) {
      onDelete(photo.id)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-foreground/95 flex flex-col">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4">
        <div className="flex items-center gap-2 text-primary-foreground/80">
          <User className="w-4 h-4" />
          <span className="text-sm">
            {photo.profiles?.display_name || "Guest"}
          </span>
          {ownerId && photo.uploader_id === ownerId && (
            <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[var(--goldenrod)] text-white">
              Host
            </span>
          )}
          <span className="text-primary-foreground/50">•</span>
          <span className="text-sm text-primary-foreground/60">
            {formatDate(photo.created_at)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {canDelete(photo) && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDelete}
              className="text-primary-foreground/80 hover:text-destructive hover:bg-destructive/20"
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
      </header>

      {/* Image */}
      <div className="flex-1 flex items-center justify-center p-4 pt-16 pb-24">
        <div className="relative w-full h-full">
          <Image
            src={photo.blob_url}
            alt={photo.caption || "Photo"}
            fill
            className="object-contain"
            sizes="100vw"
            priority
          />
        </div>
      </div>

      {/* Navigation */}
      {hasPrev && (
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}
      {hasNext && (
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 p-4">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-3">
          {photo.caption && (
            <p className="text-primary-foreground/90 text-center">{photo.caption}</p>
          )}
          <PhotoActions
            key={photo.id}
            photoId={photo.id}
            userId={userId}
            initialLiked={photo.is_liked}
            initialFavorited={photo.is_favorited}
            initialLikesCount={photo.likes_count}
            variant="inline"
            onUpdate={(data) => onPhotoUpdate(photo.id, data)}
          />
          <p className="text-sm text-primary-foreground/50">
            {currentIndex + 1} of {photos.length}
          </p>
        </div>
      </footer>
    </div>
  )
}
