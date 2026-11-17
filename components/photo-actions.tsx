"use client"

import React, { useState, useTransition } from "react"
import { Heart } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"

interface PhotoActionsProps {
  photoId: string
  userId: string
  initialLiked: boolean
  initialFavorited?: boolean
  initialLikesCount: number
  variant?: "overlay" | "inline"
  onUpdate?: (data: { is_liked: boolean; is_favorited: boolean; likes_count: number }) => void
}

export function PhotoActions({
  photoId,
  userId,
  initialLiked,
  initialFavorited = false,
  initialLikesCount,
  variant = "inline",
  onUpdate,
}: PhotoActionsProps) {
  const [liked, setLiked] = useState(initialLiked)
  const [likesCount, setLikesCount] = useState(initialLikesCount)
  const [, startTransition] = useTransition()

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    
    const newLiked = !liked
    const newCount = newLiked ? likesCount + 1 : Math.max(0, likesCount - 1)
    
    // Optimistic update
    setLiked(newLiked)
    setLikesCount(newCount)
    onUpdate?.({ is_liked: newLiked, is_favorited: initialFavorited, likes_count: newCount })

    startTransition(async () => {
      const supabase = createClient()
      
      if (newLiked) {
        const { error } = await supabase
          .from("photo_likes")
          .insert({ photo_id: photoId, user_id: userId })
        
        if (error) {
          // Revert
          setLiked(false)
          setLikesCount(likesCount)
          onUpdate?.({ is_liked: false, is_favorited: initialFavorited, likes_count: likesCount })
        }
      } else {
        const { error } = await supabase
          .from("photo_likes")
          .delete()
          .eq("photo_id", photoId)
          .eq("user_id", userId)
        
        if (error) {
          setLiked(true)
          setLikesCount(likesCount)
          onUpdate?.({ is_liked: true, is_favorited: initialFavorited, likes_count: likesCount })
        }
      }
    })
  }

  if (variant === "inline") {
    return (
      <div className="flex items-center gap-3">
        <button
          onClick={handleLike}
          className={cn(
            "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all",
            liked
              ? "bg-[#f95c4b]/20 text-[#f95c4b] border border-[#f95c4b]/40"
              : "bg-white/10 text-white/80 hover:bg-white/20 border border-white/15"
          )}
        >
          <Heart className={cn("w-4 h-4 transition-transform active:scale-125", liked && "fill-[#f95c4b] text-[#f95c4b]")} />
          <span>{likesCount}</span>
        </button>
      </div>
    )
  }

  // Overlay variant (subtle like indicator)
  return (
    <div className="absolute top-2 right-2 z-20 flex items-center opacity-90 group-hover:opacity-100 transition-opacity">
      <button
        onClick={handleLike}
        className={cn(
          "flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium backdrop-blur-md transition-all shadow-xs",
          liked
            ? "bg-black/80 text-[#f95c4b] border border-[#f95c4b]/40"
            : "bg-black/60 hover:bg-black/80 text-white/90 border border-white/15"
        )}
      >
        <Heart className={cn("w-3.5 h-3.5 transition-transform active:scale-125", liked && "fill-[#f95c4b] text-[#f95c4b]")} />
        {likesCount > 0 && <span>{likesCount}</span>}
      </button>
    </div>
  )
}
