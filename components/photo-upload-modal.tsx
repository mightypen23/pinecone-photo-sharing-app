"use client"

import { useState, useCallback } from "react"
import { X, Upload, Camera, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"
import { createClient } from "@/lib/supabase/client"

interface PhotoUploadModalProps {
  albumId: string
  onClose: () => void
  onPhotosUploaded: (photos: any[]) => void
}

export function PhotoUploadModal({ albumId, onClose, onPhotosUploaded }: PhotoUploadModalProps) {
  const [files, setFiles] = useState<File[]>([])
  const [caption, setCaption] = useState("")
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")
  const [progress, setProgress] = useState(0)

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    const imageFiles = selectedFiles.filter(file => file.type.startsWith("image/"))
    setFiles(imageFiles)
    setError("")
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const droppedFiles = Array.from(e.dataTransfer.files)
    const imageFiles = droppedFiles.filter(file => file.type.startsWith("image/"))
    setFiles(imageFiles)
    setError("")
  }, [])

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploading(true)
    setError("")
    setProgress(0)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError("You must be logged in to upload photos")
      setUploading(false)
      return
    }

    try {
      const uploadedPhotos: any[] = []
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        setProgress(Math.round(((i) / files.length) * 100))

        const formData = new FormData()
        formData.append("file", file)
        formData.append("albumId", albumId)
        formData.append("caption", i === 0 ? caption : "")

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })

        if (!response.ok) {
          const data = await response.json()
          throw new Error(data.error || "Upload failed")
        }

        const photo = await response.json()
        uploadedPhotos.push(photo)
      }

      setProgress(100)
      onPhotosUploaded(uploadedPhotos)
      onClose()
    } catch (err: any) {
      setError(err.message || "Failed to upload photos")
      setUploading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm">
      <div 
        className="relative w-full max-w-lg bg-card border-2 border-border shadow-xl polaroid-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-border">
          <h2 className="font-serif text-xl font-medium italic">Upload Photos</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted transition-colors"
            disabled={uploading}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Drop Zone - Polaroid Style */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="relative border-2 border-dashed border-border p-10 text-center hover:border-primary/50 transition-colors bg-secondary/30"
          >
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={uploading}
            />
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 border-2 border-primary/30 bg-card flex items-center justify-center mb-5" style={{ transform: 'rotate(-3deg)' }}>
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <p className="text-foreground font-medium mb-1">
                Drop photos here or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                Supports JPG, PNG, WEBP
              </p>
            </div>
          </div>

          {/* Selected Files - Polaroid Previews */}
          {files.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground uppercase tracking-wide">
                {files.length} {files.length === 1 ? "photo" : "photos"} selected
              </p>
              <div className="flex flex-wrap gap-3">
                {files.slice(0, 5).map((file, index) => (
                  <div
                    key={index}
                    className="w-16 h-20 bg-card border-2 border-border p-1 pb-3 polaroid-shadow"
                    style={{ transform: `rotate(${(index - 2) * 3}deg)` }}
                  >
                    <div className="w-full h-full overflow-hidden">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                ))}
                {files.length > 5 && (
                  <div className="w-16 h-20 bg-card border-2 border-border p-1 flex items-center justify-center">
                    <span className="text-sm text-muted-foreground font-medium">
                      +{files.length - 5}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Caption */}
          {files.length === 1 && (
            <Field>
              <FieldLabel htmlFor="caption" className="text-sm font-medium uppercase tracking-wide">
                Caption <span className="font-normal text-muted-foreground normal-case">(optional)</span>
              </FieldLabel>
              <Input
                id="caption"
                type="text"
                placeholder="Add a caption..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                disabled={uploading}
                maxLength={200}
                className="border-2 border-border"
              />
            </Field>
          )}

          {/* Error */}
          {error && (
            <p className="text-sm text-destructive text-center py-2 bg-destructive/5 border border-destructive/20">{error}</p>
          )}

          {/* Progress */}
          {uploading && (
            <div className="space-y-2">
              <div className="h-2 bg-secondary border border-border overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Uploading... {progress}%
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 p-6 border-t-2 border-border">
          <Button variant="outline" onClick={onClose} disabled={uploading} className="uppercase tracking-wider text-xs border-2">
            Cancel
          </Button>
          <Button 
            onClick={handleUpload} 
            disabled={files.length === 0 || uploading}
            className="uppercase tracking-wider text-xs"
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Upload {files.length > 0 && `(${files.length})`}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
