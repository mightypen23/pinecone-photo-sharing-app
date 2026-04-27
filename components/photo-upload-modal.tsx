"use client"

import { useState, useCallback } from "react"
import { X, Upload, ImageIcon, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"
import { createClient } from "@/lib/supabase/client"

interface PhotoUploadModalProps {
  albumId: string
  onClose: () => void
  onPhotoUploaded: (photo: any) => void
}

export function PhotoUploadModal({ albumId, onClose, onPhotoUploaded }: PhotoUploadModalProps) {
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
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        setProgress(Math.round(((i) / files.length) * 100))

        // Upload to Vercel Blob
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
        
        if (i === files.length - 1) {
          // Only call onPhotoUploaded for the last photo to trigger a refresh
          onPhotoUploaded(photo)
        }
      }

      setProgress(100)
      onClose()
    } catch (err: any) {
      setError(err.message || "Failed to upload photos")
      setUploading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm">
      <div 
        className="relative w-full max-w-lg bg-card rounded-2xl shadow-xl border border-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-medium">Upload Photos</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted transition-colors"
            disabled={uploading}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Drop Zone */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="relative border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors"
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
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <ImageIcon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-foreground font-medium mb-1">
                Drop photos here or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                Supports JPG, PNG, WEBP
              </p>
            </div>
          </div>

          {/* Selected Files */}
          {files.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {files.length} {files.length === 1 ? "photo" : "photos"} selected
              </p>
              <div className="flex flex-wrap gap-2">
                {files.slice(0, 5).map((file, index) => (
                  <div
                    key={index}
                    className="w-16 h-16 rounded-lg overflow-hidden bg-muted"
                  >
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                {files.length > 5 && (
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                    <span className="text-sm text-muted-foreground">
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
              <FieldLabel htmlFor="caption">Caption (optional)</FieldLabel>
              <Input
                id="caption"
                type="text"
                placeholder="Add a caption..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                disabled={uploading}
                maxLength={200}
              />
            </Field>
          )}

          {/* Error */}
          {error && (
            <p className="text-sm text-destructive text-center">{error}</p>
          )}

          {/* Progress */}
          {uploading && (
            <div className="space-y-2">
              <div className="h-2 bg-muted rounded-full overflow-hidden">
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
        <div className="flex justify-end gap-3 p-6 border-t border-border">
          <Button variant="outline" onClick={onClose} disabled={uploading}>
            Cancel
          </Button>
          <Button 
            onClick={handleUpload} 
            disabled={files.length === 0 || uploading}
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
