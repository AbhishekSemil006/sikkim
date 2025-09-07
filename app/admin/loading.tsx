export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <span className="text-primary-foreground font-serif font-bold text-lg">S</span>
        </div>
        <p className="text-muted-foreground">Loading admin dashboard...</p>
      </div>
    </div>
  )
}
