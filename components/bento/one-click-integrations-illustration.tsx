export default function OneClickIntegrationsIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-lg">
      <div className="text-center p-6">
        <div className="w-16 h-16 mx-auto mb-4 bg-orange-500/20 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        </div>
        <p className="text-sm text-muted-foreground">Connect with popular dev tools</p>
      </div>
    </div>
  )
}
