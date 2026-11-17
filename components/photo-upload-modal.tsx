"use client"

import React, { useState, useCallback, useRef } from "react"
import { X, Upload, Loader2, ImagePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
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
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    const imageFiles = selectedFiles.filter(file => file.type.startsWith("image/"))
    if (imageFiles.length === 0 && selectedFiles.length > 0) {
      setError("Please select valid image files (JPG, PNG, WEBP, HEIC)")
      return
    }
    setFiles(prev => [...prev, ...imageFiles])
    setError("")
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const droppedFiles = Array.from(e.dataTransfer.files)
    const imageFiles = droppedFiles.filter(file => file.type.startsWith("image/"))
    if (imageFiles.length === 0 && droppedFiles.length > 0) {
      setError("Please drop valid image files")
      return
    }
    setFiles(prev => [...prev, ...imageFiles])
    setError("")
  }, [])

  const removeFile = (indexToRemove: number) => {
    setFiles(prev => prev.filter((_, idx) => idx !== indexToRemove))
  }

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
        formData.append("caption", i === 0 ? caption.trim() : "")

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
    } catch (err: any) {
      setError(err.message || "Failed to upload photos")
      setUploading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div 
        className="relative w-full max-w-lg bg-white border border-[#e5dfd3] shadow-2xl rounded-3xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#f5f1eb]">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#141414]">Add Photos to Vault</h2>
            <p className="text-xs text-[#6e675e] mt-0.5">Original quality preserved • Instant live sharing</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#6e675e] hover:text-[#141414] hover:bg-[#faf9f5] transition-colors"
            disabled={uploading}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {/* Drop Zone */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className="relative border-2 border-dashed border-[#e5dfd3] hover:border-[#f95c4b] p-8 text-center rounded-2xl cursor-pointer bg-[#faf9f5] hover:bg-[#f5f1eb] transition-all group"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              disabled={uploading}
            />
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#e5dfd3] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shadow-2xs">
                <ImagePlus className="w-7 h-7 text-[#f95c4b]" />
              </div>
              <p className="text-sm font-semibold text-[#141414]">
                Click to browse or drop photos here
              </p>
              <p className="text-xs text-[#6e675e] mt-1">
                Supports multiple JPG, PNG, WEBP • Full uncompressed resolution
              </p>
            </div>
          </div>

          {/* Selected File Previews */}
          {files.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-medium text-[#6e675e] uppercase tracking-wider">
                  {files.length} {files.length === 1 ? "Photo" : "Photos"} Selected
                </span>
                <button
                  type="button"
                  onClick={() => setFiles([])}
                  className="text-xs text-[#e03828] hover:underline"
                  disabled={uploading}
                >
                  Clear all
                </button>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-44 overflow-y-auto p-1 bg-[#faf9f5] rounded-xl border border-[#e5dfd3]">
                {files.map((file, idx) => (
                  <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-[#e5dfd3] group bg-white">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {!uploading && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeFile(idx)
                        }}
                        className="absolute top-1 right-1 p-1 bg-black/60 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove photo"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Caption (if single photo) */}
          {files.length === 1 && (
            <div className="space-y-1.5">
              <label htmlFor="caption" className="text-xs font-mono uppercase tracking-wider text-[#6e675e] font-semibold">
                Photo Caption <span className="text-[#a0998f] normal-case font-normal">(optional)</span>
              </label>
              <input
                id="caption"
                type="text"
                placeholder="Add a story, note, or quote..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                disabled={uploading}
                maxLength={200}
                className="w-full h-11 px-3.5 rounded-xl border border-[#e5dfd3] text-sm text-[#141414] placeholder:text-[#a0998f] focus:outline-none focus:border-[#f95c4b]"
              />
            </div>
          )}

          {/* Error notice */}
          {error && (
            <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 p-3 rounded-xl">
              {error}
            </p>
          )}

          {/* Progress Bar */}
          {uploading && (
            <div className="space-y-2">
              <div className="h-2 bg-[#f5f1eb] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#f95c4b] transition-all duration-300 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-center font-mono text-[#6e675e]">
                Uploading original files... {progress}%
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-[#f5f1eb] bg-[#faf9f5]">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={uploading}
            className="h-11 px-5 border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb] rounded-xl text-xs font-medium"
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            disabled={files.length === 0 || uploading}
            className="h-11 px-6 bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl text-xs font-medium shadow-xs hover:shadow-md transition-all"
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
