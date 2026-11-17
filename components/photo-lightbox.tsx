"use client"

import React, { useEffect, useCallback } from "react"
import Image from "next/image"
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Trash2, 
  Download, 
  Crown
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhotoActions } from "@/components/photo-actions"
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
    if (confirm("Are you sure you want to remove this photo from the album?")) {
      onDelete(photo.id)
    }
  }

  const handleDownload = async () => {
    try {
      toast.info("Preparing download...")
      const res = await fetch(photo.blob_url)
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `pinecone-${photo.id.slice(0, 8)}.jpg`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      toast.success("Download started")
    } catch {
      window.open(photo.blob_url, "_blank")
    }
  }

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    } catch {
      return ""
    }
  }

  if (!photo) return null

  const isHost = ownerId && photo.uploader_id === ownerId

  return (
    <div className="fixed inset-0 z-50 bg-[#000000]/95 backdrop-blur-md flex flex-col justify-between select-none">
      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-2.5 text-white/90">
          <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold text-[#f95c4b]">
            {photo.profiles?.display_name?.charAt(0).toUpperCase() || "G"}
          </div>
          <span className="text-sm font-medium">
            {photo.profiles?.display_name || "Guest"}
          </span>
          {isHost && (
            <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#faf9f5] text-[#f95c4b] border border-[#e5dfd3]">
              <Crown className="w-2.5 h-2.5" />
              Host
            </span>
          )}
          <span className="text-white/40 hidden sm:inline">•</span>
          <span className="text-xs text-white/60 hidden sm:inline">
            {formatDate(photo.created_at)}
          </span>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          {/* Download full resolution button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDownload}
            className="text-white/80 hover:text-white hover:bg-white/10 rounded-xl"
            title="Download full resolution photo"
          >
            <Download className="w-5 h-5 text-[#f95c4b]" />
          </Button>

          {canDelete(photo) && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDelete}
              className="text-white/80 hover:text-[#e03828] hover:bg-[#e03828]/20 rounded-xl"
              title="Delete Photo"
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/10 rounded-xl"
            title="Close Lightbox (Esc)"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
      </header>

      {/* Main Center Image */}
      <div className="flex-1 flex items-center justify-center p-4 pt-4 pb-20 relative">
        <div className="relative w-full h-full max-w-5xl max-h-[78vh]">
          <Image
            key={photo.id}
            src={photo.blob_url}
            alt={photo.caption || "Full resolution photo"}
            fill
            className="object-contain"
            sizes="100vw"
            priority
          />
        </div>

        {/* Previous Button */}
        {hasPrev && (
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 backdrop-blur-md transition-all hover:scale-105"
            title="Previous (Left Arrow)"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Next Button */}
        {hasNext && (
          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 backdrop-blur-md transition-all hover:scale-105"
            title="Next (Right Arrow)"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Footer Details */}
      <footer className="relative z-10 px-6 py-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-2.5 text-center">
          {photo.caption && (
            <p className="font-serif text-lg text-white font-medium">
              &ldquo;{photo.caption}&rdquo;
            </p>
          )}

          <div className="flex items-center gap-4">
            <PhotoActions
              key={photo.id}
              photoId={photo.id}
              userId={userId}
              initialLiked={photo.is_liked}
              initialLikesCount={photo.likes_count}
              variant="inline"
              onUpdate={(data) => onPhotoUpdate(photo.id, data)}
            />

            <span className="text-xs font-mono text-white/50">
              {currentIndex + 1} of {photos.length}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
