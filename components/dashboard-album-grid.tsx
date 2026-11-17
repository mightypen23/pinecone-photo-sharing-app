"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { 
  Plus, 
  Camera, 
  ImageIcon, 
  Users, 
  BookOpen, 
  Search, 
  Copy, 
  Check, 
  QrCode, 
  Printer,
  ArrowUpRight,
  Calendar
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface Album {
  id: string
  name: string
  description: string | null
  code: string
  created_at: string
  photos: { count: number }[]
  members: { count: number }[]
}

interface DashboardAlbumGridProps {
  ownedAlbums: Album[]
  joinedAlbums: Album[]
  displayName: string
}

export function DashboardAlbumGrid({
  ownedAlbums,
  joinedAlbums,
  displayName,
}: DashboardAlbumGridProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<"all" | "owned" | "joined">("all")

  const copyCode = (code: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    toast.success(`Album code ${code} copied to clipboard!`)
    setTimeout(() => setCopiedCode(null), 2500)
  }

  const filteredOwned = useMemo(() => {
    if (!searchQuery.trim()) return ownedAlbums
    const q = searchQuery.toLowerCase()
    return ownedAlbums.filter(
      a => a.name.toLowerCase().includes(q) || a.code.toLowerCase().includes(q) || (a.description && a.description.toLowerCase().includes(q))
    )
  }, [ownedAlbums, searchQuery])

  const filteredJoined = useMemo(() => {
    if (!searchQuery.trim()) return joinedAlbums
    const q = searchQuery.toLowerCase()
    return joinedAlbums.filter(
      a => a.name.toLowerCase().includes(q) || a.code.toLowerCase().includes(q) || (a.description && a.description.toLowerCase().includes(q))
    )
  }, [joinedAlbums, searchQuery])

  const totalPhotosCount = useMemo(() => {
    const ownedTotal = ownedAlbums.reduce((acc, a) => acc + (a.photos?.[0]?.count || 0), 0)
    const joinedTotal = joinedAlbums.reduce((acc, a) => acc + (a.photos?.[0]?.count || 0), 0)
    return ownedTotal + joinedTotal
  }, [ownedAlbums, joinedAlbums])

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    } catch {
      return ""
    }
  }

  return (
    <div className="space-y-10">
      {/* Studio Header & Stats */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e5dfd3] shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#f95c4b]/10 to-transparent rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#f5f1eb]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#faf9f5] border border-[#e5dfd3] text-xs font-mono text-[#141414] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#f95c4b]" />
              <span>Event Producer Hub</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#141414]">
              Welcome back, <span className="text-[#f95c4b] italic">{displayName}</span>
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#6e675e]">
              Manage your event vaults, live presentations, and collective memories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild className="h-11 px-5 bg-[#f95c4b] hover:bg-[#e54b3a] text-white shadow-xs rounded-xl transition-all">
              <Link href="/create">
                <Plus className="w-4 h-4 mr-2" />
                Create Album
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-11 px-5 border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb] rounded-xl">
              <Link href="/join">
                <Users className="w-4 h-4 mr-2 text-[#f95c4b]" />
                Join Album
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="relative z-10 pt-6 grid grid-cols-3 gap-4">
          <div className="bg-[#faf9f5] p-4 rounded-2xl border border-[#e5dfd3]">
            <p className="text-xs font-medium text-[#6e675e] uppercase tracking-wider">Hosted Albums</p>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#141414] mt-1">{ownedAlbums.length}</p>
          </div>
          <div className="bg-[#faf9f5] p-4 rounded-2xl border border-[#e5dfd3]">
            <p className="text-xs font-medium text-[#6e675e] uppercase tracking-wider">Joined Events</p>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#141414] mt-1">{joinedAlbums.length}</p>
          </div>
          <div className="bg-[#faf9f5] p-4 rounded-2xl border border-[#e5dfd3]">
            <p className="text-xs font-medium text-[#6e675e] uppercase tracking-wider">Total Memories</p>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#141414] mt-1">{totalPhotosCount}</p>
          </div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e675e]" />
          <input
            type="text"
            placeholder="Search albums by name or 6-character code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#e5dfd3] text-sm text-[#141414] placeholder:text-[#a0998f] focus:outline-none focus:ring-2 focus:ring-[#f95c4b]/30 focus:border-[#f95c4b]"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#e5dfd3]/60 rounded-xl border border-[#e5dfd3] self-start sm:self-auto">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
              activeTab === "all" ? "bg-[#000000] text-white shadow-xs" : "text-[#6e675e] hover:text-[#141414]"
            }`}
          >
            All ({ownedAlbums.length + joinedAlbums.length})
          </button>
          <button
            onClick={() => setActiveTab("owned")}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
              activeTab === "owned" ? "bg-[#000000] text-white shadow-xs" : "text-[#6e675e] hover:text-[#141414]"
            }`}
          >
            Hosted by You ({ownedAlbums.length})
          </button>
          <button
            onClick={() => setActiveTab("joined")}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
              activeTab === "joined" ? "bg-[#000000] text-white shadow-xs" : "text-[#6e675e] hover:text-[#141414]"
            }`}
          >
            Joined Events ({joinedAlbums.length})
          </button>
        </div>
      </div>

      {/* Hosted Albums Section */}
      {(activeTab === "all" || activeTab === "owned") && (
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[#f95c4b]" />
            <h2 className="font-serif text-2xl font-medium text-[#141414]">My Event Albums</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#e5dfd3] text-[#141414] font-mono font-medium">
              {filteredOwned.length}
            </span>
          </div>

          {filteredOwned.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOwned.map((album) => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  isOwner={true}
                  copiedCode={copiedCode}
                  onCopyCode={copyCode}
                  formattedDate={formatDate(album.created_at)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border-2 border-dashed border-[#e5dfd3] p-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center mx-auto mb-4">
                <Camera className="w-7 h-7 text-[#f95c4b]" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#141414] mb-2">No albums found</h3>
              <p className="text-sm text-[#6e675e] max-w-sm mx-auto mb-6">
                {searchQuery ? "No albums match your search query." : "Create your first event album to get a printable table QR sign and start collecting guest shots."}
              </p>
              <Button asChild className="bg-[#f95c4b] hover:bg-[#e54b3a] text-white rounded-xl">
                <Link href="/create">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Album
                </Link>
              </Button>
            </div>
          )}
        </section>
      )}

      {/* Joined Albums Section */}
      {(activeTab === "all" || activeTab === "joined") && (
        <section className="space-y-6 pt-4">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-[#141414]" />
            <h2 className="font-serif text-2xl font-medium text-[#141414]">Joined Events</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#e5dfd3] text-[#141414] font-mono font-medium">
              {filteredJoined.length}
            </span>
          </div>

          {filteredJoined.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJoined.map((album) => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  isOwner={false}
                  copiedCode={copiedCode}
                  onCopyCode={copyCode}
                  formattedDate={formatDate(album.created_at)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border-2 border-dashed border-[#e5dfd3] p-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#faf9f5] border border-[#e5dfd3] flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-[#141414]" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#141414] mb-2">No joined events</h3>
              <p className="text-sm text-[#6e675e] max-w-sm mx-auto mb-6">
                Attending a wedding, conference, or dinner? Enter the 6-character code to join the collective vault.
              </p>
              <Button asChild variant="outline" className="border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb] rounded-xl">
                <Link href="/join">
                  <Users className="w-4 h-4 mr-2 text-[#f95c4b]" />
                  Join an Album
                </Link>
              </Button>
            </div>
          )}
        </section>
      )}
    </div>
  )
}

function AlbumCard({
  album,
  isOwner,
  copiedCode,
  onCopyCode,
  formattedDate,
}: {
  album: Album
  isOwner: boolean
  copiedCode: string | null
  onCopyCode: (code: string, e: React.MouseEvent) => void
  formattedDate: string
}) {
  const photoCount = album.photos?.[0]?.count || 0
  const memberCount = album.members?.[0]?.count || 0

  return (
    <div className="bg-white rounded-2xl border border-[#e5dfd3] shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1">
      {/* Top Banner Accent */}
      <div className={`h-1.5 w-full ${isOwner ? "bg-[#f95c4b]" : "bg-[#000000]"}`} />

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3 mb-3">
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold ${
              isOwner ? "bg-[#faf9f5] text-[#f95c4b] border border-[#e5dfd3]" : "bg-[#f5f1eb] text-[#141414] border border-[#e5dfd3]"
            }`}>
              {isOwner ? "Host Organizer" : "Joined Guest"}
            </span>

            {/* Quick Copy Code Pill */}
            <button
              onClick={(e) => onCopyCode(album.code, e)}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#faf9f5] hover:bg-[#e5dfd3]/50 border border-[#e5dfd3] text-xs font-mono font-medium text-[#141414] transition-colors"
              title="Click to copy album code"
            >
              <span>{album.code}</span>
              {copiedCode === album.code ? (
                <Check className="w-3 h-3 text-emerald-600" />
              ) : (
                <Copy className="w-3 h-3 text-[#6e675e]" />
              )}
            </button>
          </div>

          <Link href={`/album/${album.code}`} className="block group/link">
            <h3 className="font-serif text-xl font-medium text-[#141414] group-hover/link:text-[#f95c4b] transition-colors line-clamp-1">
              {album.name}
            </h3>
          </Link>

          {album.description && (
            <p className="mt-2 text-xs text-[#6e675e] line-clamp-2 leading-relaxed">
              {album.description}
            </p>
          )}
        </div>

        {/* Card Metadata Footer */}
        <div className="mt-6 pt-4 border-t border-[#f5f1eb]">
          <div className="flex items-center justify-between text-xs text-[#6e675e] mb-4">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#141414]">
                <ImageIcon className="w-3.5 h-3.5 text-[#f95c4b]" />
                {photoCount} {photoCount === 1 ? "photo" : "photos"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#6e675e]" />
                {memberCount + 1}
              </span>
            </div>
            {formattedDate && (
              <span className="text-[11px] text-[#8a847b] flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formattedDate}
              </span>
            )}
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="flex-1 h-9 bg-[#000000] hover:bg-[#141414] text-white text-xs font-medium rounded-lg">
              <Link href={`/album/${album.code}`}>
                View Album
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </Button>

            {isOwner && (
              <Button asChild variant="outline" size="sm" className="h-9 px-3 border-[#e5dfd3] bg-white text-[#141414] hover:bg-[#f5f1eb] rounded-lg" title="Print Invitation">
                <Link href={`/album/${album.code}/share`}>
                  <Printer className="w-4 h-4 text-[#f95c4b]" />
                  <span className="sr-only">Print Invitation</span>
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
