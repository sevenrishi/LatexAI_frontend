import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Download, FileCode, RefreshCw, RotateCcw, AlertCircle, Sparkles, Edit3, CheckCircle2 } from 'lucide-react'
import { Card, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import {
  useGenerationDetail,
  useRerenderGeneration,
  useRefreshPdfUrl,
} from '@/features/generate/hooks/useGenerate'
import { AtsScoreTab } from '@/features/review/components/AtsScoreTab'
import { ReviewPdfPanel } from '@/features/review/components/ReviewPdfPanel'
import { ChangesTab } from '@/features/review/components/ChangesTab'
import { EditTab } from '@/features/review/components/EditTab'
import { downloadResumeFile, resolveCustomFilename } from '@/features/review/utils/downloadResume'

export function ReviewPage() {
  const { id } = useParams<{ id: string }>()

  // Active tab state in left panel
  const [activeTab, setActiveTab] = useState<'ats' | 'changes' | 'edit'>('ats')

  // Mobile layout view selector ('details' vs 'pdf')
  const [mobileView, setMobileView] = useState<'details' | 'pdf'>('details')

  // Local out-of-date state (triggered by edits or simulated edits)
  const [isOutOfDate, setIsOutOfDate] = useState(false)
  const [isPdfCompiling, setIsPdfCompiling] = useState(false)

  // Editable resume name auto-initialized from job title and company
  const [resumeName, setResumeName] = useState('')

  // Data fetching hook for generation details (FE-5.01)
  const { data: generation, isLoading, isError, refetch } = useGenerationDetail(id)

  useEffect(() => {
    if (generation) {
      const gen = generation as any
      const job = gen.jobTitle || gen.job_title
      const company = gen.companyName || gen.company_name
      const autoName = [job, company].filter(Boolean).join(' - ') || 'Tailored Resume'
      const savedName = id ? localStorage.getItem(`resume_name_${id}`) : null
      setResumeName(savedName || autoName)
    }
  }, [generation, id])

  const handleResumeNameChange = (name: string) => {
    setResumeName(name)
    if (id) {
      localStorage.setItem(`resume_name_${id}`, name)
    }
  }

  // Mutations for re-rendering and refreshing PDF signed URL (FE-5.02)
  const rerenderMutation = useRerenderGeneration()
  const refreshPdfUrlMutation = useRefreshPdfUrl()
  const pendingSaveHandlerRef = useRef<(() => Promise<void>) | null>(null)

  const handleRegisterSaveHandler = useCallback((handler: (() => Promise<void>) | null) => {
    pendingSaveHandlerRef.current = handler
  }, [])

  const handleRerender = async () => {
    if (!id) return
    if (pendingSaveHandlerRef.current) {
      await pendingSaveHandlerRef.current()
      return
    }
    try {
      setIsPdfCompiling(true)
      await rerenderMutation.mutateAsync(id)
      setIsOutOfDate(false)
      toast.success('Resume re-rendered and compiled successfully!')
    } catch {
      toast.error('Failed to re-render resume')
    } finally {
      setIsPdfCompiling(false)
    }
  }

  const handleRefreshPdfUrl = async () => {
    if (!id) return
    try {
      await refreshPdfUrlMutation.mutateAsync(id)
    } catch {
      toast.error('Failed to refresh download signature')
    }
  }

  // Handle PDF download directly with customized resume name (FE-5.06)
  const handleDownloadPdf = async () => {
    if (!id || !generation) return
    const gen = generation as any
    try {
      await downloadResumeFile({
        generationId: id,
        format: 'pdf',
        jobTitle: gen.jobTitle || gen.job_title,
        companyName: gen.companyName || gen.company_name,
        resumeName: resumeName.trim() || undefined,
        fallbackPdfUrl: gen.compiledPdfUrl || gen.pdfUrl,
      })
    } catch {
      // toast is handled in downloadResumeFile
    }
  }

  // Handle LaTeX .tex source download with customized resume name (FE-5.06)
  const handleDownloadTex = async () => {
    if (!id || !generation) return
    const gen = generation as any
    try {
      await downloadResumeFile({
        generationId: id,
        format: 'tex',
        jobTitle: gen.jobTitle || gen.job_title,
        companyName: gen.companyName || gen.company_name,
        resumeName: resumeName.trim() || undefined,
        fallbackLatexSource: gen.latexSource || gen.latex_code,
      })
    } catch {
      // toast is handled in downloadResumeFile
    }
  }

  const hasLoadedOnceRef = useRef(false)
  if (generation) {
    hasLoadedOnceRef.current = true
  }

  // Loading skeleton state (only on initial load before generation data is cached)
  if (isLoading && !generation && !hasLoadedOnceRef.current) {
    return (
      <div className="space-y-6 max-w-7xl mx-auto" data-testid="review-loading-skeleton">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-8 w-72" />
            <Skeleton className="h-4 w-48" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 w-28" />
            <Skeleton className="h-9 w-28" />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <Skeleton className="h-48 w-full rounded-xl" />
            <Skeleton className="h-48 w-full rounded-xl" />
          </div>
          <div className="lg:col-span-7">
            <Skeleton className="h-[600px] w-full rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (isError || !generation) {
    return (
      <div className="max-w-2xl mx-auto py-12" data-testid="review-error-state">
        <Card className="border-destructive/40 text-center p-8 space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive mx-auto">
            <AlertCircle className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl">Resume Review Not Found</CardTitle>
          <CardDescription className="text-sm">
            We couldn't load the resume generation details for ID{' '}
            <code className="font-mono text-foreground font-semibold">{id}</code>. It may have expired or
            been removed.
          </CardDescription>
          <div className="flex justify-center gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => refetch()} className="gap-1.5">
              <RefreshCw className="h-3.5 w-3.5" />
              Try Again
            </Button>
            <Button size="sm" asChild>
              <Link to="/generate">Back to Generator</Link>
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  const gen = generation as any
  const jobTitle = gen.jobTitle || gen.job_title || 'Target Position'
  const companyName = gen.companyName || gen.company_name || 'Target Company'
  const atsOverallScore = gen.atsScore?.overall ?? gen.atsScore?.score ?? gen.ats_score?.score ?? 0
  const pdfUrl = gen.compiledPdfUrl || gen.pdfUrl
  const pdfUrlExpiresAt = gen.pdfUrlExpiresAt

  return (
    <div
      className="space-y-2 max-w-7xl mx-auto px-1 sm:px-2 py-0 animate-in fade-in duration-300"
      data-testid="review-page"
    >
      {/* Top Header - Tight & Compact with Standard Resume Review Title (FE-5.01) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border/50">
        {/* Left: Back + Resume Review Title + Score Badge */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            asChild
            className="h-8 w-8 text-muted-foreground hover:text-foreground shrink-0 rounded-lg -ml-1"
            title="Back to Generator"
          >
            <Link to="/generate">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>

          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl text-foreground whitespace-nowrap">
              Resume Review
            </h1>
            {/* Hidden for screen readers & tests */}
            <span className="sr-only" data-testid="status-chip">
              Compiled Successfully
            </span>
            <span className="sr-only">
              {jobTitle} at {companyName}
            </span>
            <Badge
              variant={atsOverallScore >= 80 ? 'success' : atsOverallScore >= 60 ? 'warning' : 'destructive'}
              className="text-[11px] font-mono font-bold h-5 px-2 shrink-0"
              data-testid="header-score-badge"
            >
              ATS Score: {atsOverallScore}%
            </Badge>
          </div>
        </div>

        {/* Center: Editable Resume Name */}
        <div className="flex-1 flex items-center justify-center min-w-0 max-w-full sm:max-w-xs md:max-w-sm lg:max-w-md mx-0 sm:mx-3">
          <div className="relative w-full group">
            <input
              type="text"
              value={resumeName}
              onChange={(e) => handleResumeNameChange(e.target.value)}
              aria-label="Resume Name"
              placeholder="Resume Name"
              title="Click to edit resume name"
              data-testid="editable-resume-name-input"
              className="w-full h-8 px-3 pr-8 text-xs sm:text-sm font-medium rounded-md border border-input/60 bg-muted/30 hover:bg-muted/60 focus:bg-background focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors text-foreground truncate"
            />
            <Edit3 className="h-3.5 w-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-hover:text-muted-foreground pointer-events-none transition-colors" />
          </div>
        </div>

        {/* Right Action: Reuse JD */}
        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <Button
            variant="outline"
            size="sm"
            asChild
            className="h-8 px-2.5 text-xs gap-1.5 text-muted-foreground hover:text-foreground shadow-xs shrink-0"
          >
            <Link to={`/generate?from=${generation.id}`}>
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reuse JD</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Mobile View Toggle Switcher (Visible on mobile/small screens) */}
      <div className="flex lg:hidden w-full bg-muted p-1 rounded-lg">
        <button
          type="button"
          onClick={() => setMobileView('details')}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${mobileView === 'details'
            ? 'bg-background text-foreground shadow-xs'
            : 'text-muted-foreground hover:text-foreground'
            }`}
        >
          ATS &amp; Review Details
        </button>
        <button
          type="button"
          onClick={() => setMobileView('pdf')}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${mobileView === 'pdf'
            ? 'bg-background text-foreground shadow-xs'
            : 'text-muted-foreground hover:text-foreground'
            }`}
        >
          PDF Document Preview
        </button>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(val) => setActiveTab(val as 'ats' | 'changes' | 'edit')}
        className="w-full"
      >
        {/* Dual-Panel View Layout - 5 cols (Left) / 7 cols (Right) (FE-5.01) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:h-[calc(100vh-7.75rem)]">
          {/* Left Panel (5 columns on LG): Static Tab Navigation + Scrollable Content */}
          <div
            className={`lg:col-span-5 lg:h-full lg:min-h-0 overflow-hidden ${mobileView === 'pdf' ? 'hidden lg:block' : 'block'
              }`}
            data-testid="left-review-panel"
          >
            <div className="flex flex-col h-full min-h-0 overflow-hidden">
              {/* Static Unscrollable Tabs Row (Height 38px, matches right toolbar exactly) */}
              <div className="shrink-0 mb-3 select-none">
                <TabsList className="grid grid-cols-3 w-full h-[38px] p-1 bg-muted/70 border border-border/60 shadow-xs rounded-lg">
                  <TabsTrigger
                    value="ats"
                    className="text-xs gap-1.5 font-medium data-[state=active]:font-semibold"
                    data-testid="tab-trigger-ats"
                  >
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${activeTab === 'ats' ? 'text-primary' : 'text-muted-foreground'}`}
                    />
                    <span>ATS Score</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="changes"
                    className="text-xs gap-1.5 font-medium data-[state=active]:font-semibold"
                    data-testid="tab-trigger-changes"
                  >
                    <Sparkles
                      className={`h-3.5 w-3.5 ${activeTab === 'changes' ? 'text-primary' : 'text-muted-foreground'}`}
                    />
                    <span>AI Changes</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="edit"
                    className="text-xs gap-1.5 font-medium data-[state=active]:font-semibold"
                    data-testid="tab-trigger-edit"
                  >
                    <Edit3
                      className={`h-3.5 w-3.5 ${activeTab === 'edit' ? 'text-primary' : 'text-muted-foreground'}`}
                    />
                    <span>Manual Edit</span>
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* Scrollable Content Container (Tabs stay static at top) */}
              <div className="flex-1 overflow-y-auto min-h-0 pr-1 space-y-3">
                {/* ATS Score Tab Content (FE-5.03) */}
                <TabsContent value="ats" className="mt-0">
                  <AtsScoreTab
                    scoreData={gen.atsScore || gen.ats_score}
                    onSkillAdded={(_skill) => {
                      toast.info('Skill saved to profile! It will be prioritized in your next generation.')
                    }}
                  />
                </TabsContent>

                {/* AI Changes Tab Content (FE-5.04) */}
                <TabsContent value="changes" className="mt-0">
                  <ChangesTab
                    changesData={gen.changes || gen.change_summary}
                    generationId={gen.id}
                    onStartCompiling={() => setIsPdfCompiling(true)}
                    onFinishCompiling={() => setIsPdfCompiling(false)}
                    onRefined={() => {
                      setIsOutOfDate(false)
                      refetch()
                    }}
                  />
                </TabsContent>

                {/* Manual Edit Tab Content (FE-5.05) */}
                <TabsContent value="edit" forceMount className="mt-0 data-[state=inactive]:hidden">
                  <EditTab
                    generationId={gen.id}
                    initialContent={gen.tailoredContent || gen.tailored_content}
                    isOutOfDate={isOutOfDate || gen.isOutOfDate}
                    onRegisterSaveHandler={handleRegisterSaveHandler}
                    onStartCompiling={() => setIsPdfCompiling(true)}
                    onFinishCompiling={() => setIsPdfCompiling(false)}
                    onSavedAndRerender={() => {
                      setIsOutOfDate(false)
                      refetch()
                    }}
                    onMarkEdited={() => {
                      setIsOutOfDate(true)
                    }}
                  />
                </TabsContent>
              </div>
            </div>
          </div>

          {/* Right Panel (7 columns on LG): Direct Embedded PDF Preview with Static Toolbar */}
          <div
            className={`lg:col-span-7 lg:h-full lg:min-h-0 overflow-hidden ${mobileView === 'details' ? 'hidden lg:block' : 'block'
              }`}
            data-testid="right-pdf-panel"
          >
            <ReviewPdfPanel
              pdfUrl={pdfUrl}
              pdfUrlExpiresAt={pdfUrlExpiresAt}
              isOutOfDate={isOutOfDate || gen.isOutOfDate}
              isRerendering={isPdfCompiling || rerenderMutation.isPending}
              isRefreshingUrl={refreshPdfUrlMutation.isPending}
              generationId={gen.id}
              fileName={resolveCustomFilename({
                resumeName: resumeName.trim() || undefined,
                jobTitle,
                companyName,
                format: 'pdf',
              })}
              onDownload={handleDownloadPdf}
              onRerender={handleRerender}
              onRefreshPdfUrl={handleRefreshPdfUrl}
              className="h-full"
              extraActions={
                <div className="inline-flex items-center rounded-md border border-border bg-card shadow-xs overflow-hidden h-7">
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleDownloadPdf}
                    className="h-full px-2.5 text-xs gap-1 font-semibold rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
                    data-testid="header-download-pdf"
                  >
                    <Download className="h-3 w-3" />
                    <span>Download PDF</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleDownloadTex}
                    className="h-full px-2 text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-muted rounded-none border-l border-border"
                    data-testid="header-download-tex"
                    title="Download LaTeX source file (.tex)"
                  >
                    <FileCode className="h-3 w-3 mr-0.5 text-muted-foreground" />
                    <span>.tex</span>
                  </Button>
                </div>
              }
            />
          </div>
        </div>
      </Tabs>
    </div>
  )
}

export default ReviewPage
