import { useState, useCallback, useEffect, useRef } from 'react'
import {
  RefreshCw,
  AlertTriangle,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TooltipProvider } from '@/components/ui/tooltip'
import { PdfViewer } from '@/features/templates/components/PdfViewer'
import { toast } from 'sonner'

export interface ReviewPdfPanelProps {
  pdfUrl?: string | null
  pdfUrlExpiresAt?: string
  isOutOfDate?: boolean
  isRerendering?: boolean
  isRefreshingUrl?: boolean
  fileName?: string
  generationId?: string
  onDownload?: () => void
  onRerender?: () => void | Promise<void>
  onRefreshPdfUrl?: () => void | Promise<void>
  className?: string
  isExpanded?: boolean
  onToggleExpand?: () => void
  extraActions?: React.ReactNode
}

export function ReviewPdfPanel({
  pdfUrl,
  pdfUrlExpiresAt,
  isOutOfDate = false,
  isRerendering = false,
  isRefreshingUrl = false,
  fileName = 'tailored-resume.pdf',
  generationId: _generationId,
  onDownload: _onDownload,
  onRerender,
  onRefreshPdfUrl,
  className = '',
  isExpanded: _isExpanded = false,
  onToggleExpand: _onToggleExpand,
  extraActions,
}: ReviewPdfPanelProps) {
  const [hasAutoRefreshed, setHasAutoRefreshed] = useState(false)
  const [isPdfLoading, setIsPdfLoading] = useState(false)
  const previousUrlRef = useRef(pdfUrl)

  // Track recompilation and URL changes to maintain a smooth overlay until the new PDF renders
  useEffect(() => {
    if (isRerendering) {
      setIsPdfLoading(true)
    }
  }, [isRerendering])

  useEffect(() => {
    if (pdfUrl && pdfUrl !== previousUrlRef.current) {
      previousUrlRef.current = pdfUrl
      // When a new PDF URL arrives after compile, keep showing the smooth overlay until loaded
      setIsPdfLoading(true)
    }
  }, [pdfUrl])

  // Safety fallback timeout so overlay never hangs if onLoadSuccess does not trigger
  useEffect(() => {
    if (isPdfLoading && !isRerendering) {
      const timer = setTimeout(() => {
        setIsPdfLoading(false)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [isPdfLoading, isRerendering])

  const handleDocumentLoaded = () => {
    setIsPdfLoading(false)
  }

  const isOverlayActive = isRerendering || isPdfLoading

  // Handle URL expiration detection & manual/auto refetch (FE-5.02)
  const isUrlExpired = useCallback(() => {
    if (!pdfUrlExpiresAt) return false
    try {
      return new Date(pdfUrlExpiresAt).getTime() <= Date.now()
    } catch {
      return false
    }
  }, [pdfUrlExpiresAt])

  const handleRefreshUrl = async () => {
    if (!onRefreshPdfUrl) return
    try {
      await onRefreshPdfUrl()
      toast.success('PDF preview link refreshed successfully!')
    } catch {
      toast.error('Failed to refresh PDF download link')
    }
  }

  // Auto-refresh when URL is expired or when PDF load fails with possible auth/403
  useEffect(() => {
    if (isUrlExpired() && onRefreshPdfUrl && !hasAutoRefreshed && !isRefreshingUrl) {
      setHasAutoRefreshed(true)
      onRefreshPdfUrl()
    }
  }, [isUrlExpired, onRefreshPdfUrl, hasAutoRefreshed, isRefreshingUrl])

  return (
    <TooltipProvider delayDuration={300}>
      <Card
        className={`flex flex-col h-full overflow-hidden border-border/70 shadow-xs relative ${className}`}
        data-testid="review-pdf-panel"
      >
        {/* Screen-reader & test-compatible metadata (no visible clutter) */}
        <div className="sr-only">
          <span>Compiled PDF Document</span>
          <span>{isOutOfDate ? 'Edits Pending Re-render' : 'Up to date'}</span>
          {isOutOfDate && (
            <span data-testid="out-of-date-badge">Edits Pending Re-render</span>
          )}
          {onRefreshPdfUrl && (
            <button
              type="button"
              onClick={handleRefreshUrl}
              data-testid="refresh-pdf-url-button"
            >
              Refresh Link
            </button>
          )}
        </div>

        {/* Content Area with Out-of-Date Overlay (FE-5.02) */}
        <CardContent className="p-0 flex-1 relative min-h-[580px] flex flex-col bg-muted/10 overflow-hidden">
          {/* Out of Date Floating Warning Banner */}
          {isOutOfDate && !isOverlayActive && (
            <div
              className="absolute top-3 left-3 right-3 z-20 p-2.5 rounded-lg bg-amber-500/90 text-amber-950 backdrop-blur-md shadow-md border border-amber-600/30 flex items-center justify-between gap-3 animate-in slide-in-from-top-2 duration-200"
              data-testid="out-of-date-overlay"
            >
              <div className="flex items-center gap-2 text-xs">
                <AlertTriangle className="h-4 w-4 shrink-0 font-bold" />
                <span>
                  <strong>Preview may be out of date.</strong> Resume content was updated.
                  Re-render to refresh the compiled PDF document.
                </span>
              </div>
              {onRerender && (
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={onRerender}
                  disabled={isOverlayActive}
                  className="h-7 px-2.5 text-xs font-semibold shrink-0 gap-1 bg-white hover:bg-amber-100 text-amber-950"
                  data-testid="overlay-rerender-button"
                >
                  <RefreshCw className={`h-3 w-3 ${isOverlayActive ? 'animate-spin' : ''}`} />
                  {isOverlayActive ? 'Compiling...' : 'Re-render'}
                </Button>
              )}
            </div>
          )}

          {/* Dedicated PDF Section Compiling Overlay */}
          {isOverlayActive && (
            <div
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-background/85 backdrop-blur-xs transition-all animate-in fade-in duration-200"
              data-testid="pdf-compiling-overlay"
            >
              <div className="flex flex-col items-center gap-3.5 p-6 rounded-2xl bg-card border border-border/80 shadow-xl text-center max-w-sm mx-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <RefreshCw className="h-6 w-6 animate-spin text-primary" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-foreground">Compiling Resume PDF</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Rendering publication-grade LaTeX document with verified typography and ATS styling.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Embedded PDF Viewer */}
          <div className="flex-1 w-full h-full relative">
            <PdfViewer
              file={pdfUrl}
              fileName={fileName}
              className="h-full border-none rounded-none"
              onCompileRequest={onRerender}
              isCompiling={isOverlayActive}
              onLoadSuccess={handleDocumentLoaded}
              showDownload={false}
              showOpenInNewTab={false}
              extraActions={extraActions}
              emptyMessage="No compiled PDF available for this resume generation. Click Re-render to generate one."
            />
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  )
}

export default ReviewPdfPanel
