"use client"

import { useState, useTransition } from "react"
import { Heart, Bookmark } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"

interface PhotoActionsProps {
  photoId: string
  userId: string
  initialLiked: boolean
  initialFavorited: boolean
  initialLikesCount: number
  variant?: "overlay" | "inline"
  onUpdate?: (data: { is_liked: boolean; is_favorited: boolean; likes_count: number }) => void
}

export function PhotoActions({
  photoId,
  userId,
  initialLiked,
  initialFavorited,
  initialLikesCount,
  variant = "overlay",
  onUpdate,
}: PhotoActionsProps) {
  const [liked, setLiked] = useState(initialLiked)
  const [favorited, setFavorited] = useState(initialFavorited)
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
    onUpdate?.({ is_liked: newLiked, is_favorited: favorited, likes_count: newCount })

    startTransition(async () => {
      const supabase = createClient()
      
      if (newLiked) {
        const { error } = await supabase
          .from("photo_likes")
          .insert({ photo_id: photoId, user_id: userId })
        
        if (error) {
          // Revert on error
          setLiked(false)
          setLikesCount(likesCount)
          onUpdate?.({ is_liked: false, is_favorited: favorited, likes_count: likesCount })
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
          onUpdate?.({ is_liked: true, is_favorited: favorited, likes_count: likesCount })
        }
      }
    })
  }

  const handleFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    
    const newFavorited = !favorited
    
    // Optimistic update
    setFavorited(newFavorited)
    onUpdate?.({ is_liked: liked, is_favorited: newFavorited, likes_count: likesCount })

    startTransition(async () => {
      const supabase = createClient()
      
      if (newFavorited) {
        const { error } = await supabase
          .from("photo_favorites")
          .insert({ photo_id: photoId, user_id: userId })
        
        if (error) {
          setFavorited(false)
          onUpdate?.({ is_liked: liked, is_favorited: false, likes_count: likesCount })
        }
      } else {
        const { error } = await supabase
          .from("photo_favorites")
          .delete()
          .eq("photo_id", photoId)
          .eq("user_id", userId)
        
        if (error) {
          setFavorited(true)
          onUpdate?.({ is_liked: liked, is_favorited: true, likes_count: likesCount })
        }
      }
    })
  }

  if (variant === "inline") {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={handleLike}
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-2 rounded-full transition-all font-medium",
            "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50",
            liked && "bg-orangered text-white border-orangered"
          )}
          aria-label={liked ? "Unlike" : "Like"}
        >
          <Heart 
            className={cn("w-4 h-4 transition-all", liked && "fill-white")} 
          />
          <span className="text-xs font-medium">{likesCount}</span>
        </button>
        <button
          onClick={handleFavorite}
          className={cn(
            "inline-flex items-center justify-center w-9 h-9 rounded-full transition-all",
            "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50",
            favorited && "bg-[#ffa500] text-white border-[#ffa500]"
          )}
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
        >
          <Bookmark 
            className={cn("w-4 h-4 transition-all", favorited && "fill-white")} 
          />
        </button>
      </div>
    )
  }

  // Overlay variant - on photo cards
  return (
    <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
      <button
        onClick={handleFavorite}
        className={cn(
          "inline-flex items-center justify-center w-9 h-9 rounded-full transition-all shadow-lg hover:scale-110",
          "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100",
          favorited && "bg-[#ffa500] text-white border-[#ffa500]"
        )}
        aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      >
        <Bookmark 
          className={cn(
            "w-4 h-4 transition-all", 
            favorited ? "fill-white" : ""
          )} 
        />
      </button>
      <button
        onClick={handleLike}
        className={cn(
          "inline-flex items-center gap-1 justify-center min-w-9 h-9 px-2 rounded-full transition-all shadow-lg hover:scale-110",
          "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100",
          liked && "bg-orangered text-white border-orangered"
        )}
        aria-label={liked ? "Unlike" : "Like"}
      >
        <Heart 
          className={cn(
            "w-4 h-4 transition-all", 
            liked ? "fill-white" : ""
          )} 
        />
        {likesCount > 0 && (
          <span className={cn(
            "text-xs font-semibold",
            liked ? "text-white" : "text-gray-700"
          )}>
            {likesCount}
          </span>
        )}
      </button>
    </div>
  )
}
