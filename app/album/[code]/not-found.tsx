import Link from "next/link"
import { Camera, Search, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AlbumNotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
            <Camera className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-3xl font-light tracking-tight text-foreground">
            Album Not Found
          </h1>
        </div>

        {/* Not Found Card */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-4 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <CardTitle className="text-xl font-medium">{"We couldn't find that album"}</CardTitle>
            <CardDescription className="text-base">
              The album code you entered may be incorrect or the album may have been deleted.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full">
              <Link href="/join">
                <span>Try Another Code</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/dashboard">
                Go to Dashboard
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
