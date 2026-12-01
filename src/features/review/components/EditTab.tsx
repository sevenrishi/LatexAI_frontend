import { useState, useEffect, useRef } from 'react'
import {
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Sparkles,
  AlertTriangle,
  Briefcase,
  Code2,
  FolderGit2,
  FileText,
  Loader2,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { CharCounter } from '@/components/common/CharCounter'
import { TagInput } from '@/components/common/TagInput'
import { toast } from 'sonner'
import type { TailoredContent, EditableRole, EditableProject } from '@/types/generation'
import {
  usePatchGenerationContent,
  useResetGenerationContent,
  useRerenderGeneration,
} from '@/features/generate/hooks/useGenerate'

export interface EditTabProps {
  generationId: string
  initialContent?: TailoredContent
  isOutOfDate?: boolean
  onSavedAndRerender?: () => void
  onMarkEdited?: () => void
  onRegisterSaveHandler?: (handler: (() => Promise<void>) | null) => void
  onStartCompiling?: () => void
  onFinishCompiling?: () => void
  className?: string
}

export const DEFAULT_TAILORED_CONTENT: TailoredContent = {
  summary:
    'Senior Full Stack & Distributed Systems Engineer with experience designing high-throughput architectures, resilient microservices, and developer-facing APIs in TypeScript, React, Python, and PostgreSQL. Proven track record scaling platforms to millions of daily transactions with high reliability.',
  experience: [
    {
      id: 'exp_stripe_01',
      roleTitle: 'Senior Software Engineer',
      companyName: 'FinTech Cloud Inc.',
      period: '2022 - Present',
      bullets: [
        'Architected distributed payment processing microservices using TypeScript, Node.js, and PostgreSQL, handling 2.5M daily transactions.',
        'Engineered low-latency checkout APIs with Redis caching and query indexing, slashing p99 latency by 42%.',
        'Standardized Docker-based CI/CD pipelines and unit testing suites, achieving 99.98% release uptime and cut deployment duration by half.',
      ],
    },
    {
      id: 'exp_stripe_02',
      roleTitle: 'Full Stack Engineer',
      companyName: 'PlatformWorks',
      period: '2020 - 2022',
      bullets: [
        'Engineered responsive merchant dashboards in React and TypeScript with atomic design patterns, improving user task completion by 35%.',
        'Structured relational data models and automated schema migrations across multi-tenant PostgreSQL clusters.',
      ],
    },
  ],
  skills: {
    'Languages & Core': ['TypeScript', 'JavaScript', 'Go', 'Python', 'SQL'],
    'Frameworks & Libraries': ['React', 'Node.js', 'Express', 'Tailwind CSS', 'Next.js'],
    'Databases & Systems': ['PostgreSQL', 'Redis', 'Docker', 'Distributed Systems', 'Git'],
  },
  projects: [
    {
      id: 'proj_stripe_01',
      title: 'Distributed Transaction Ledger',
      technologies: 'Go, PostgreSQL, Docker, Redis',
      bullets: [
        'Implemented double-entry bookkeeping ledger engine with ACID guarantees and idempotent API endpoints.',
        'Benchmarked transaction throughput up to 10,000 ops/second on sandboxed container clusters.',
      ],
    },
  ],
}

/**
 * Normalizes any backend or incoming tailored content structure into
 * the safe, canonical `TailoredContent` shape expected by EditTab.
 */
export function normalizeTailoredContent(raw?: any): TailoredContent {
  if (!raw) return DEFAULT_TAILORED_CONTENT

  // 1. Summary
  const summary =
    typeof raw.summary === 'string' && raw.summary.trim()
      ? raw.summary
      : DEFAULT_TAILORED_CONTENT.summary

  // 2. Experience
  let experience: EditableRole[] = []
  if (Array.isArray(raw.experience)) {
    experience = raw.experience.map((exp: any, idx: number) => {
      const bullets: string[] = Array.isArray(exp.bullets)
        ? exp.bullets
            .map((b: any) => (typeof b === 'string' ? b : b?.text || ''))
            .filter((t: string) => Boolean(t && t.trim()))
        : []

      const period =
        exp.period ||
        (exp.startDate
          ? `${exp.startDate} – ${exp.endDate || (exp.current ? 'Present' : '')}`
          : '')

      return {
        id: exp.id || `exp_${idx}`,
        roleTitle: exp.roleTitle || exp.title || 'Role Title',
        companyName: exp.companyName || exp.company || 'Company',
        period,
        bullets: bullets.length > 0 ? bullets : ['Achievement bullet.'],
      }
    })
  }
  if (experience.length === 0) {
    experience = DEFAULT_TAILORED_CONTENT.experience
  }

  // 3. Skills: Handle both Record<string, string[]> and Array<{ id, name, category }>
  let skills: Record<string, string[]> = {}
  if (raw.skills && !Array.isArray(raw.skills) && typeof raw.skills === 'object') {
    for (const [cat, items] of Object.entries(raw.skills)) {
      if (Array.isArray(items)) {
        skills[cat] = items
          .map((i: any) => (typeof i === 'string' ? i : i?.name || ''))
          .filter(Boolean)
      }
    }
  } else if (Array.isArray(raw.skills)) {
    for (const s of raw.skills) {
      const cat = s?.category || 'Technical Skills'
      const name = typeof s === 'string' ? s : s?.name || ''
      if (name) {
        if (!skills[cat]) skills[cat] = []
        if (!skills[cat].includes(name)) skills[cat].push(name)
      }
    }
  }
  if (Object.keys(skills).length === 0) {
    skills = DEFAULT_TAILORED_CONTENT.skills
  }

  // 4. Projects: Handle both { technologies, bullets: string[] } and { techStack: string[], description: string }
  let projects: EditableProject[] = []
  if (Array.isArray(raw.projects)) {
    projects = raw.projects.map((proj: any, idx: number) => {
      const technologies =
        proj.technologies ||
        (Array.isArray(proj.techStack) ? proj.techStack.join(', ') : '') ||
        'Technologies'

      let bullets: string[] = []
      if (Array.isArray(proj.bullets)) {
        bullets = proj.bullets
          .map((b: any) => (typeof b === 'string' ? b : b?.text || ''))
          .filter((t: string) => Boolean(t && t.trim()))
      } else if (typeof proj.description === 'string' && proj.description.trim()) {
        bullets = [proj.description.trim()]
      }

      return {
        id: proj.id || `proj_${idx}`,
        title: proj.title || 'Project',
        technologies,
        bullets: bullets.length > 0 ? bullets : ['Key project accomplishment and impact.'],
      }
    })
  }
  if (projects.length === 0) {
    projects = DEFAULT_TAILORED_CONTENT.projects
  }

  return { summary, experience, skills, projects }
}

export function EditTab({
  generationId,
  initialContent,
  isOutOfDate = false,
  onSavedAndRerender,
  onMarkEdited,
  onRegisterSaveHandler,
  onStartCompiling,
  onFinishCompiling,
  className = '',
}: EditTabProps) {
  // Local form state with defensive normalization
  const [content, setContent] = useState<TailoredContent>(() =>
    normalizeTailoredContent(initialContent)
  )
  const [isDirty, setIsDirty] = useState(false)
  const [needsAutoSave, setNeedsAutoSave] = useState(false)
  const [autoSaveStatus, setAutoSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [resetDialogOpen, setResetDialogOpen] = useState(false)

  // API mutations
  const patchMutation = usePatchGenerationContent()
  const rerenderMutation = useRerenderGeneration()
  const resetMutation = useResetGenerationContent()

  const isSaving = patchMutation.isPending || rerenderMutation.isPending
  const isResetting = resetMutation.isPending

  // Update local content when initialContent changes, unless user has unsaved edits
  useEffect(() => {
    if (initialContent && !isDirty) {
      setContent(normalizeTailoredContent(initialContent))
    }
  }, [initialContent, isDirty])

  const markDirty = () => {
    setIsDirty(true)
    setNeedsAutoSave(true)
    setAutoSaveStatus('idle')
    onMarkEdited?.()
  }

  // --- Handlers for Summary ---
  const handleSummaryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent((prev) => ({ ...prev, summary: e.target.value }))
    markDirty()
  }

  // --- Handlers for Experience Bullets & Roles ---
  const handleBulletChange = (roleIndex: number, bulletIndex: number, text: string) => {
    setContent((prev) => {
      const newExp = [...(prev.experience || [])]
      const newBullets = [...(newExp[roleIndex]?.bullets || [])]
      newBullets[bulletIndex] = text
      newExp[roleIndex] = { ...newExp[roleIndex], bullets: newBullets }
      return { ...prev, experience: newExp }
    })
    markDirty()
  }

  const handleAddBullet = (roleIndex: number) => {
    setContent((prev) => {
      const newExp = [...(prev.experience || [])]
      const newBullets = [...(newExp[roleIndex]?.bullets || []), 'New tailored achievement bullet.']
      newExp[roleIndex] = { ...newExp[roleIndex], bullets: newBullets }
      return { ...prev, experience: newExp }
    })
    markDirty()
  }

  const handleDeleteBullet = (roleIndex: number, bulletIndex: number) => {
    setContent((prev) => {
      const newExp = [...(prev.experience || [])]
      const newBullets = (newExp[roleIndex]?.bullets || []).filter((_, i) => i !== bulletIndex)
      newExp[roleIndex] = { ...newExp[roleIndex], bullets: newBullets }
      return { ...prev, experience: newExp }
    })
    markDirty()
  }

  const handleAddRole = () => {
    setContent((prev) => ({
      ...prev,
      experience: [
        ...(prev.experience || []),
        {
          id: `exp_custom_${Date.now()}`,
          roleTitle: 'Software Engineer',
          companyName: 'Company Name',
          period: '2023 - Present',
          bullets: ['Engineered scalable software solutions driving measurable performance improvements.'],
        },
      ],
    }))
    markDirty()
  }

  // --- Handlers for Skills ---
  const handleSkillsChange = (category: string, newTags: string[]) => {
    setContent((prev) => ({
      ...prev,
      skills: {
        ...(prev.skills || {}),
        [category]: newTags,
      },
    }))
    markDirty()
  }

  // --- Handlers for Projects ---
  const handleProjectBulletChange = (projIndex: number, bulletIndex: number, text: string) => {
    setContent((prev) => {
      const newProjs = [...(prev.projects || [])]
      const newBullets = [...(newProjs[projIndex]?.bullets || [])]
      newBullets[bulletIndex] = text
      newProjs[projIndex] = { ...newProjs[projIndex], bullets: newBullets }
      return { ...prev, projects: newProjs }
    })
    markDirty()
  }

  const handleProjectTechChange = (projIndex: number, text: string) => {
    setContent((prev) => {
      const newProjs = [...(prev.projects || [])]
      newProjs[projIndex] = { ...newProjs[projIndex], technologies: text }
      return { ...prev, projects: newProjs }
    })
    markDirty()
  }

  const handleAddProject = () => {
    setContent((prev) => ({
      ...prev,
      projects: [
        ...(prev.projects || []),
        {
          id: `proj_custom_${Date.now()}`,
          title: 'Full-Stack Application',
          technologies: 'React, TypeScript, Node.js',
          bullets: ['Architected end-to-end cloud platform with real-time analytics.'],
        },
      ],
    }))
    markDirty()
  }

  // --- Build PATCH payload preserving original metadata ---
  const buildPatchPayload = () => {
    const rawExpList: any[] = Array.isArray((initialContent as any)?.experience)
      ? (initialContent as any).experience
      : []
    const rawProjList: any[] = Array.isArray((initialContent as any)?.projects)
      ? (initialContent as any).projects
      : []

    return {
      summary: content.summary,
      experience: (content.experience || []).map((r, rIdx) => {
        const orig = rawExpList.find((e) => e?.id === r.id) || rawExpList[rIdx]
        const periodParts = r.period ? r.period.split(/\s*(?:–|—|--)\s*/) : []
        return {
          id: r.id || `exp_${rIdx}`,
          company: r.companyName,
          companyName: r.companyName,
          title: r.roleTitle,
          roleTitle: r.roleTitle,
          location: orig?.location || undefined,
          period: r.period,
          startDate: orig?.startDate || periodParts[0]?.trim() || '2022-01',
          endDate:
            orig?.endDate !== undefined
              ? orig.endDate
              : periodParts[1] && periodParts[1].trim().toLowerCase() !== 'present'
                ? periodParts[1].trim()
                : null,
          current: orig?.current ?? false,
          bullets: (r.bullets || []).map((bText, bIdx) => ({
            id: orig?.bullets?.[bIdx]?.id || `b_${r.id || rIdx}_${bIdx}`,
            sourceBulletId: orig?.bullets?.[bIdx]?.sourceBulletId,
            text: bText,
            keywordsMatched: orig?.bullets?.[bIdx]?.keywordsMatched,
          })),
        }
      }),
      skills: content.skills,
      projects: (content.projects || []).map((p, pIdx) => {
        const orig = rawProjList.find((pr) => pr?.id === p.id) || rawProjList[pIdx]
        return {
          id: p.id || `proj_${pIdx}`,
          title: p.title,
          role: orig?.role || undefined,
          description: (p.bullets || []).join('. '),
          technologies: p.technologies,
          techStack: p.technologies
            ? p.technologies.split(',').map((t) => t.trim()).filter(Boolean)
            : [],
          bullets: p.bullets,
          ...(orig?.liveUrl ? { liveUrl: orig.liveUrl } : {}),
          ...(orig?.repoUrl ? { repoUrl: orig.repoUrl } : {}),
        }
      }),
    }
  }

  // --- Debounced Auto-Save on Manual Edit ---
  const buildPayloadRef = useRef(buildPatchPayload)
  buildPayloadRef.current = buildPatchPayload
  const patchMutateRef = useRef(patchMutation.mutateAsync)
  patchMutateRef.current = patchMutation.mutateAsync

  useEffect(() => {
    if (!needsAutoSave || !generationId || isSaving || isResetting) return

    const timer = setTimeout(async () => {
      setAutoSaveStatus('saving')
      try {
        await patchMutateRef.current({
          id: generationId,
          content: buildPayloadRef.current() as any,
        })
        setNeedsAutoSave(false)
        setAutoSaveStatus('saved')
      } catch {
        setAutoSaveStatus('idle')
      }
    }, 800)

    return () => clearTimeout(timer)
  }, [needsAutoSave, content, generationId, isSaving, isResetting])

  // --- Primary Action: Save and Re-render ---
  const handleSaveAndRerender = async () => {
    if (!generationId) return
    try {
      onStartCompiling?.()
      const payload = buildPatchPayload()

      // 1. Patch content
      await patchMutation.mutateAsync({ id: generationId, content: payload as any })
      setNeedsAutoSave(false)
      setAutoSaveStatus('saved')
      // 2. Re-render generation
      await rerenderMutation.mutateAsync(generationId)
      setIsDirty(false)
      toast.success('Resume content saved and PDF recompiled successfully!')
      onSavedAndRerender?.()
    } catch (err: any) {
      const msg =
        err?.response?.data?.error?.message ||
        err?.message ||
        'Failed to save changes or recompile resume.'
      toast.error(msg)
    } finally {
      onFinishCompiling?.()
    }
  }

  const saveHandlerRef = useRef(handleSaveAndRerender)
  saveHandlerRef.current = handleSaveAndRerender

  useEffect(() => {
    if (!onRegisterSaveHandler) return
    if (isDirty) {
      onRegisterSaveHandler(() => saveHandlerRef.current())
    } else {
      onRegisterSaveHandler(null)
    }
    return () => {
      onRegisterSaveHandler(null)
    }
  }, [isDirty, onRegisterSaveHandler])

  // --- Secondary Action: Reset to AI version ---
  const handleConfirmReset = async () => {
    if (!generationId) return
    try {
      onStartCompiling?.()
      await resetMutation.mutateAsync(generationId)
      await rerenderMutation.mutateAsync(generationId)
      setContent(normalizeTailoredContent(initialContent))
      setIsDirty(false)
      setResetDialogOpen(false)
      toast.success('Restored original AI tailored resume.')
      onSavedAndRerender?.()
    } catch {
      toast.error('Failed to reset content.')
    } finally {
      onFinishCompiling?.()
    }
  }

  return (
    <div className={`space-y-6 ${className}`} data-testid="edit-tab-preview">
      {onMarkEdited && (
        <button
          type="button"
          onClick={onMarkEdited}
          className="sr-only"
          data-testid="simulate-edit-button"
        >
          Simulate Edit
        </button>
      )}
      <div className="space-y-6" data-testid="edit-tab">
        {/* Sleek Action Bar - Minimalist & Compact */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-card/60 border border-border/60 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <h2 className="text-xs font-semibold text-foreground">Content Editor</h2>
            {autoSaveStatus === 'saving' && (
              <span className="text-[10px] text-muted-foreground">Saving...</span>
            )}
            {autoSaveStatus === 'saved' && isDirty && (
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400">Saved</span>
            )}
            {(isDirty || isOutOfDate) && (
              <Badge variant="warning" className="text-[10px] py-0 h-5 gap-1 font-medium animate-pulse">
                <AlertTriangle className="h-2.5 w-2.5" />
                Uncompiled changes
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setResetDialogOpen(true)}
              disabled={isSaving || isResetting}
              className="h-7 px-2 text-xs gap-1 text-muted-foreground hover:text-foreground"
              data-testid="reset-ai-button"
            >
              {isResetting ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <RotateCcw className="h-3 w-3 text-muted-foreground" />
              )}
              <span>Reset to AI</span>
            </Button>

            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={handleSaveAndRerender}
              disabled={isSaving}
              className="h-7 px-2.5 text-xs gap-1 font-semibold shadow-xs"
              data-testid="save-rerender-button"
            >
              {isSaving ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <Save className="h-3 w-3" />
              )}
              <span>Save &amp; Re-render</span>
            </Button>
          </div>
        </div>

        {/* 1. Professional Summary Field */}
        <Card className="border-border/70 shadow-xs" data-testid="edit-summary-card">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                <span>Professional Summary</span>
              </CardTitle>
              <CharCounter current={(content.summary || '').length} max={500} />
            </div>
            <CardDescription className="text-xs">
              A concise 2-3 sentence overview highlighting relevant expertise and target technologies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={content.summary || ''}
              onChange={handleSummaryChange}
              rows={4}
              maxLength={500}
              className="text-xs leading-relaxed"
              placeholder="Write your professional summary..."
              data-testid="summary-textarea"
            />
          </CardContent>
        </Card>

        {/* 2. Experience Bullets per Role */}
        <Card className="border-border/70 shadow-xs" data-testid="edit-experience-card">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                <span>Work Experience Bullets</span>
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {(content.experience || []).length} Roles
                </Badge>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleAddRole}
                  className="h-7 text-xs gap-1"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Role</span>
                </Button>
              </div>
            </div>
            <CardDescription className="text-xs">
              Fine-tune action verbs, quantified outcomes, and technical keywords for each position.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {(content.experience || []).map((role, roleIdx) => (
              <div
                key={role.id || roleIdx}
                className="p-4 rounded-xl bg-muted/20 border border-border/70 space-y-4"
                data-testid={`edit-role-${role.id}`}
              >
                <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-border/50">
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{role.roleTitle}</h3>
                    <p className="text-xs text-muted-foreground">
                      {role.companyName} {role.period && `• ${role.period}`}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleAddBullet(roleIdx)}
                    className="h-7 text-xs gap-1"
                    data-testid={`add-bullet-${role.id}`}
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add Bullet</span>
                  </Button>
                </div>

                <div className="space-y-2.5">
                  {(role.bullets || []).map((bullet, bulletIdx) => (
                    <div
                      key={bulletIdx}
                      className="flex items-start gap-2"
                      data-testid={`bullet-row-${role.id}-${bulletIdx}`}
                    >
                      <span className="text-[11px] font-mono text-muted-foreground mt-2 w-5 text-right shrink-0">
                        {bulletIdx + 1}.
                      </span>
                      <Textarea
                        value={bullet}
                        onChange={(e) =>
                          handleBulletChange(roleIdx, bulletIdx, e.target.value)
                        }
                        rows={2}
                        className="text-xs flex-1"
                        placeholder="Achievement bullet..."
                        data-testid={`bullet-input-${role.id}-${bulletIdx}`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteBullet(roleIdx, bulletIdx)}
                        className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive shrink-0 mt-1"
                        title="Delete bullet"
                        data-testid={`delete-bullet-${role.id}-${bulletIdx}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 3. Skills Grouped by Category */}
        <Card className="border-border/70 shadow-xs" data-testid="edit-skills-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Code2 className="h-4 w-4 text-primary" />
              <span>Skills by Category</span>
            </CardTitle>
            <CardDescription className="text-xs">
              Edit skills tags to be rendered in your resume's technical skills section.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(content.skills || {}).map(([category, tags]) => (
              <div key={category} className="space-y-1.5" data-testid={`skills-category-${category}`}>
                <label className="text-xs font-semibold text-foreground">{category}</label>
                <TagInput
                  value={Array.isArray(tags) ? tags : []}
                  onChange={(newTags) => handleSkillsChange(category, newTags)}
                  placeholder={`Add to ${category}...`}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 4. Projects Section */}
        <Card className="border-border/70 shadow-xs" data-testid="edit-projects-card">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <FolderGit2 className="h-4 w-4 text-primary" />
                <span>Featured Projects</span>
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddProject}
                className="h-7 text-xs gap-1"
              >
                <Plus className="h-3 w-3" />
                <span>Add Project</span>
              </Button>
            </div>
            <CardDescription className="text-xs">
              Highlighted personal and open-source projects tailored to the role.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {(content.projects || []).map((proj, projIdx) => (
              <div
                key={proj.id || projIdx}
                className="p-4 rounded-xl bg-muted/20 border border-border/70 space-y-3"
                data-testid={`edit-project-${proj.id}`}
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-xs font-bold text-foreground">{proj.title}</h3>
                  <div className="w-full sm:w-72">
                    <Input
                      value={proj.technologies || ''}
                      onChange={(e) => handleProjectTechChange(projIdx, e.target.value)}
                      placeholder="Technologies (e.g. Go, PostgreSQL)"
                      className="h-7 text-xs"
                      data-testid={`proj-tech-${proj.id}`}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {(proj.bullets || []).map((bullet, bIdx) => (
                    <Textarea
                      key={bIdx}
                      value={bullet}
                      onChange={(e) =>
                        handleProjectBulletChange(projIdx, bIdx, e.target.value)
                      }
                      rows={2}
                      className="text-xs"
                      placeholder="Project details..."
                      data-testid={`proj-bullet-${proj.id}-${bIdx}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Bottom Save CTA */}
        <div className="flex justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setResetDialogOpen(true)}
            disabled={isSaving || isResetting}
            className="text-xs gap-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset to AI</span>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleSaveAndRerender}
            disabled={isSaving}
            className="text-xs gap-1.5 font-semibold"
            data-testid="bottom-save-button"
          >
            {isSaving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            <span>Save and Re-render</span>
          </Button>
        </div>

        {/* Confirm Reset Dialog */}
        <ConfirmDialog
          open={resetDialogOpen}
          onOpenChange={setResetDialogOpen}
          title="Reset to AI Tailored Version?"
          description="Are you sure you want to discard your manual edits? This will restore the original AI-tailored resume bullets and professional summary."
          confirmText="Yes, Reset"
          onConfirm={handleConfirmReset}
        />
      </div>
    </div>
  )
}

export default EditTab
