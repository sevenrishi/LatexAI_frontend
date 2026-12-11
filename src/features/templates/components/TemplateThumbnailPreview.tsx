import { Template } from '@/types/template'

interface ExperienceEntry {
  org: string
  dates: string
  role: string
  location: string
  bullets: string[]
}

interface EducationEntry {
  school: string
  dates: string
  degree: string
  location: string
  details?: string
}

interface ProjectEntry {
  name: string
  stack: string
  year: string
  bullet: string
}

interface ResumeSampleData {
  name: string
  headline?: string
  contact: string
  summary?: string
  education: EducationEntry[]
  experience: ExperienceEntry[]
  projects?: ProjectEntry[]
  skills: Array<{ label: string; value: string }>
  certifications?: string[]
}

interface TemplateVisualConfig {
  align: 'center' | 'left'
  font: 'serif' | 'sans' | 'monoHeader'
  uppercaseName?: boolean
  smallCapsSections?: boolean
  uppercaseSections?: boolean
  nameColor?: string
  headlineColor?: string
  accentColor?: string
  ruleColor?: string
  headerBg?: string
  headerBorderLeft?: string
  dense?: boolean
  sectionOrder: Array<'Summary' | 'Education' | 'Experience' | 'Projects' | 'Skills' | 'Certifications'>
  sample: ResumeSampleData
}

const TEMPLATE_VISUALS: Record<string, TemplateVisualConfig> = {
  tpl_default_swe: {
    align: 'center',
    font: 'serif',
    smallCapsSections: true,
    accentColor: '#111827',
    ruleColor: '#111827',
    sectionOrder: ['Summary', 'Skills', 'Experience', 'Projects', 'Education', 'Certifications'],
    sample: {
      name: 'Alex Rivera',
      contact: '+1 (415) 890-4321  |  alex.rivera@example.com  |  linkedin.com/in/arivera  |  github.com/arivera',
      summary:
        'Senior Software Engineer with 7+ years architecting low-latency distributed systems, event-driven microservices, and LLM inference pipelines.',
      skills: [
        { label: 'Languages', value: 'Go, TypeScript, Python, Rust, SQL, C++' },
        { label: 'Frameworks & Cloud', value: 'React, Node.js, gRPC, Kubernetes, AWS, Kafka, PostgreSQL, Redis' },
      ],
      experience: [
        {
          org: 'Stripe',
          dates: '2022 -- Present',
          role: 'Senior Backend Engineer',
          location: 'San Francisco, CA',
          bullets: [
            'Architected Go & Kafka ledger pipeline processing 120k tx/s with p99 latency under 18ms.',
            'Reduced Kubernetes cluster compute spend by 34% ($420k/yr) via bin-packing and autoscaling.',
          ],
        },
        {
          org: 'Datadog',
          dates: '2020 -- 2022',
          role: 'Software Engineer II',
          location: 'New York, NY',
          bullets: [
            'Built real-time time-series anomaly detector ingesting 4.5TB/day of infrastructure metrics.',
            'Cut query tail latency by 52% by redesigning shard routing and Redis caching layers.',
          ],
        },
        {
          org: 'Cloudflare',
          dates: '2018 -- 2020',
          role: 'Systems Engineer',
          location: 'Austin, TX',
          bullets: [
            'Implemented edge rate-limiting worker in Rust handling 800k req/s across 300+ PoPs.',
          ],
        },
      ],
      projects: [
        {
          name: 'VectorFlow',
          stack: 'Rust, Tokio, gRPC',
          year: '2024',
          bullet: 'Open-source HNSW vector index achieving 3.2x lower tail latency on 10M embeddings.',
        },
      ],
      education: [
        {
          school: 'University of California, Berkeley',
          dates: '2014 -- 2018',
          degree: 'B.S. in Electrical Engineering & Computer Sciences (GPA: 3.88)',
          location: 'Berkeley, CA',
        },
      ],
      certifications: ['AWS Certified Solutions Architect -- Professional (2024)'],
    },
  },

  tpl_minimal_tech: {
    align: 'left',
    font: 'monoHeader',
    uppercaseSections: true,
    headlineColor: '#4b5563',
    accentColor: '#111827',
    ruleColor: '#111827',
    sectionOrder: ['Summary', 'Experience', 'Projects', 'Education', 'Skills', 'Certifications'],
    sample: {
      name: 'Jordan Chen',
      headline: 'Staff Platform & Site Reliability Engineer',
      contact: '+1 (206) 555-0148  |  jordan.chen@infra.dev  |  Seattle, WA  |  github.com/jchen-sre',
      summary:
        'Platform architect specializing in multi-region Kubernetes, Terraform IaC, zero-trust service meshes, and 99.99% availability SLAs.',
      experience: [
        {
          org: 'HashiCorp',
          dates: '2021 -- Present',
          role: 'Staff Infrastructure Engineer',
          location: 'Seattle, WA',
          bullets: [
            'Led multi-cloud control plane migration across AWS & GCP serving 14,000 enterprise clusters.',
            'Automated disaster recovery failover reducing RTO from 45 minutes to 90 seconds.',
          ],
        },
        {
          org: 'Twilio',
          dates: '2019 -- 2021',
          role: 'Senior SRE',
          location: 'San Francisco, CA',
          bullets: [
            'Designed Envoy/Istio observability mesh with OpenTelemetry tracing for 400+ microservices.',
            'Eliminated 85% of paging noise by introducing SLO burn-rate alerting in Prometheus.',
          ],
        },
      ],
      projects: [
        {
          name: 'KubeDrift',
          stack: 'Go, Kubernetes CRD, Helm',
          year: '2023',
          bullet: 'Automated cluster configuration drift detector with Slack & PagerDuty remediation hooks.',
        },
        {
          name: 'ZeroTrust-TF',
          stack: 'Terraform, OPA, AWS IAM',
          year: '2022',
          bullet: 'Policy-as-code module library enforcing least-privilege IAM across 120+ AWS accounts.',
        },
      ],
      education: [
        {
          school: 'University of Washington',
          dates: '2015 -- 2019',
          degree: 'B.S. in Computer Science & Systems',
          location: 'Seattle, WA',
        },
      ],
      skills: [
        { label: 'Infrastructure', value: 'Kubernetes, Terraform, Docker, Istio, Helm, Ansible, Linux' },
        { label: 'Cloud & Observability', value: 'AWS, GCP, Prometheus, Grafana, OpenTelemetry, Datadog' },
      ],
      certifications: ['CKA (Certified Kubernetes Administrator)  •  CKS (Security Specialist)'],
    },
  },

  tpl_harvard_classic: {
    align: 'center',
    font: 'serif',
    uppercaseName: true,
    uppercaseSections: true,
    accentColor: '#111827',
    ruleColor: '#111827',
    sectionOrder: ['Summary', 'Education', 'Experience', 'Projects', 'Skills', 'Certifications'],
    sample: {
      name: 'Claire Bennett',
      contact: '+1 (617) 555-0192  |  c.bennett@hbs-alum.edu  |  Boston, MA  |  linkedin.com/in/clairebennett',
      summary:
        'Strategy & Operations leader with 6 years of MBB management consulting experience driving $150M+ EBITDA turnarounds and GTM transformations.',
      education: [
        {
          school: 'Harvard Business School',
          dates: '2020 -- 2022',
          degree: 'Master of Business Administration (MBA), Baker Scholar (Top 5%)',
          location: 'Boston, MA',
        },
        {
          school: 'Cornell University',
          dates: '2014 -- 2018',
          degree: 'B.A. in Economics & Applied Mathematics, Magna Cum Laude',
          location: 'Ithaca, NY',
        },
      ],
      experience: [
        {
          org: 'McKinsey & Company',
          dates: '2022 -- Present',
          role: 'Engagement Manager',
          location: 'New York, NY',
          bullets: [
            'Directed 8-person team on post-merger integration for $4.2B healthcare acquisition, capturing $65M synergies.',
            'Redesigned B2B SaaS pricing & packaging strategy lifting net dollar retention by 11 percentage points.',
          ],
        },
        {
          org: 'Bain & Company',
          dates: '2018 -- 2020',
          role: 'Senior Associate Consultant',
          location: 'Boston, MA',
          bullets: [
            'Executed commercial due diligence across 12 private equity software buyouts totaling $3.8B.',
            'Built unit-economics & churn cohort models adopted by client CFO office across 4 regions.',
          ],
        },
      ],
      projects: [
        {
          name: 'Global Supply Chain Resilience Playbook',
          stack: 'Executive Whitepaper',
          year: '2023',
          bullet: 'Co-authored firm-wide benchmark study cited by 25+ Fortune 500 COO offices.',
        },
      ],
      skills: [
        { label: 'Core', value: 'M&A Due Diligence, Pricing Strategy, P&L Modeling, Board Presentations' },
        { label: 'Tools & Languages', value: 'SQL, Tableau, Python (pandas), Excel VBA, French (Fluent)' },
      ],
    },
  },

  tpl_wso_finance: {
    align: 'center',
    font: 'serif',
    smallCapsSections: true,
    dense: true,
    accentColor: '#09090b',
    ruleColor: '#09090b',
    sectionOrder: ['Education', 'Experience', 'Projects', 'Skills', 'Certifications'],
    sample: {
      name: 'Marcus Vance',
      contact: '+1 (212) 555-0174  |  mvance@wharton.upenn.edu  |  New York, NY  |  linkedin.com/in/marcusvance',
      education: [
        {
          school: 'The Wharton School, University of Pennsylvania',
          dates: '2017 -- 2021',
          degree: 'B.S. in Economics (Finance & Statistics), Summa Cum Laude, GPA: 3.94/4.00',
          location: 'Philadelphia, PA',
          details: 'Coursework: Stochastic Calculus, Fixed Income Derivatives, Corporate Valuation, Econometrics',
        },
      ],
      experience: [
        {
          org: 'Goldman Sachs',
          dates: '2022 -- Present',
          role: 'Investment Banking Associate, TMT Group',
          location: 'New York, NY',
          bullets: [
            'Executed 6 sell-side M&A and IPO transactions totaling $11.4B in aggregate enterprise value.',
            'Built 3-statement LBO, DCF, and accretion/dilution models for $2.8B enterprise software buyout.',
            'Authored confidential information memoranda (CIM) and management presentations for C-suite.',
          ],
        },
        {
          org: 'Citadel Securities',
          dates: '2021 -- 2022',
          role: 'Quantitative Research Analyst',
          location: 'Chicago, IL',
          bullets: [
            'Developed statistical arbitrage alpha signals in C++ & Python improving Sharpe ratio by 0.42.',
            'Backtested options volatility surface calibration across 1,200+ US equities.',
          ],
        },
      ],
      projects: [
        {
          name: 'Selected Transaction: $2.8B Cloud Infrastructure LBO',
          stack: 'Lead Financial Advisor',
          year: '2024',
          bullet: 'Structured senior/mezzanine debt tranches and sensitivity tables for sponsor investment committee.',
        },
      ],
      skills: [
        { label: 'Financial', value: 'LBO/DCF Modeling, Comps, M&A Valuation, Bloomberg Terminal, Capital IQ, FactSet' },
        { label: 'Technical', value: 'Python, C++, SQL, R, Excel VBA' },
      ],
      certifications: ['CFA Charterholder (Level III Passed)  •  FINRA Series 79 & 63'],
    },
  },

  tpl_academic_cv: {
    align: 'center',
    font: 'serif',
    nameColor: '#183a63',
    headlineColor: '#334155',
    accentColor: '#183a63',
    ruleColor: '#183a63',
    sectionOrder: ['Summary', 'Education', 'Experience', 'Projects', 'Skills', 'Certifications'],
    sample: {
      name: 'Dr. Priya Nair',
      headline: 'Postdoctoral Research Fellow — Machine Learning & Computational Biology',
      contact: '+1 (650) 555-0133  |  pnair@stanford.edu  |  scholar.google.com/pnair  |  github.com/priyanair-ml',
      summary:
        'ML researcher investigating equivariant graph neural networks for protein folding and generative molecular design (14 peer-reviewed papers, 1,400+ citations).',
      education: [
        {
          school: 'Massachusetts Institute of Technology (MIT)',
          dates: '2019 -- 2024',
          degree: 'Ph.D. in Electrical Engineering & Computer Science',
          location: 'Cambridge, MA',
          details: 'Thesis: "Geometric Deep Learning for De Novo Protein-Ligand Binding"',
        },
        {
          school: 'Indian Institute of Technology (IIT) Bombay',
          dates: '2015 -- 2019',
          degree: 'B.Tech. in Computer Science & Engineering (Institute Silver Medalist)',
          location: 'Mumbai, India',
        },
      ],
      experience: [
        {
          org: 'Stanford AI Lab (SAIL)',
          dates: '2024 -- Present',
          role: 'Postdoctoral Research Fellow',
          location: 'Stanford, CA',
          bullets: [
            'Leading diffusion-based antibody design project trained on 64x H100 GPUs in PyTorch.',
            'Co-advising 4 Ph.D. candidates; co-instructor for CS224W (Machine Learning with Graphs).',
          ],
        },
        {
          org: 'Google DeepMind',
          dates: 'Summer 2023',
          role: 'Research Scientist Intern',
          location: 'London, UK',
          bullets: [
            'Published NeurIPS 2023 Spotlight paper improving binding affinity prediction MAE by 19%.',
          ],
        },
      ],
      projects: [
        {
          name: 'Selected Publication: EquiBindDiff (NeurIPS 2023 Spotlight)',
          stack: 'PyTorch, JAX, RDKit',
          year: '2023',
          bullet: 'SE(3)-equivariant diffusion model achieving state-of-the-art blind docking accuracy.',
        },
      ],
      skills: [
        { label: 'Research & ML', value: 'PyTorch, JAX, CUDA, Geometric Deep Learning, Diffusion Models, Molecular Dynamics' },
      ],
      certifications: ['MIT Presidential Fellowship  •  NeurIPS Outstanding Reviewer Award (2024)'],
    },
  },

  tpl_awesome_modern: {
    align: 'left',
    font: 'sans',
    headlineColor: '#0f766e',
    accentColor: '#0f766e',
    ruleColor: '#14b8a6',
    headerBorderLeft: '#0f766e',
    headerBg: '#f0fdfa',
    sectionOrder: ['Summary', 'Experience', 'Projects', 'Skills', 'Education'],
    sample: {
      name: "Liam O'Connor",
      headline: 'Principal Full-Stack & Design Systems Engineer',
      contact: '+1 (512) 555-0167  |  liam@oconnor.io  |  Austin, TX  |  github.com/liamoc',
      summary:
        'Product-minded Principal Engineer bridging React 19 UI architecture, TypeScript SDKs, and high-throughput GraphQL/Rust backends.',
      experience: [
        {
          org: 'Vercel',
          dates: '2022 -- Present',
          role: 'Principal Frontend & Edge Engineer',
          location: 'Remote',
          bullets: [
            'Spearheaded Next.js App Router streaming compiler optimizations cutting TTFB by 41%.',
            'Designed accessible Radix-based component system adopted across 30+ product surfaces.',
          ],
        },
        {
          org: 'Linear',
          dates: '2020 -- 2022',
          role: 'Senior Product Engineer',
          location: 'San Francisco, CA',
          bullets: [
            'Engineered local-first IndexedDB sync engine delivering sub-16ms optimistic UI updates.',
            'Built real-time collaborative issue editor with CRDT conflict resolution.',
          ],
        },
        {
          org: 'Figma',
          dates: '2018 -- 2020',
          role: 'Software Engineer',
          location: 'San Francisco, CA',
          bullets: [
            'Implemented WebGL canvas plugin inspector APIs used by 200k+ community developers.',
          ],
        },
      ],
      projects: [
        {
          name: 'SyncKit',
          stack: 'TypeScript, WebSockets, SQLite WASM',
          year: '2024',
          bullet: 'Zero-config local-first sync engine with 4.8k GitHub stars and 99.4% test coverage.',
        },
      ],
      skills: [
        { label: 'Frontend', value: 'TypeScript, React 19, Next.js, Tailwind CSS, WebGL, Vite, Playwright' },
        { label: 'Backend', value: 'Node.js, Rust, PostgreSQL, GraphQL, Redis, Cloudflare Workers' },
      ],
      education: [
        {
          school: 'University of Texas at Austin',
          dates: '2014 -- 2018',
          degree: 'B.S. in Computer Science (Turing Scholars Honors)',
          location: 'Austin, TX',
        },
      ],
    },
  },

  tpl_deedy_compact: {
    align: 'center',
    font: 'sans',
    uppercaseSections: true,
    dense: true,
    headlineColor: '#475569',
    accentColor: '#1e293b',
    ruleColor: '#94a3b8',
    sectionOrder: ['Education', 'Experience', 'Projects', 'Skills', 'Certifications'],
    sample: {
      name: 'Sophia Patel',
      headline: 'CS New Grad  •  Distributed Systems & ML Infrastructure',
      contact: '+1 (408) 555-0185  |  spatel@cmu.edu  |  Pittsburgh, PA  |  github.com/sophiapatel',
      education: [
        {
          school: 'Carnegie Mellon University',
          dates: '2021 -- 2025',
          degree: 'B.S. in Computer Science, Minor in Machine Learning (GPA: 3.96/4.0)',
          location: 'Pittsburgh, PA',
          details: 'Coursework: Distributed Systems (15-440), Operating Systems (15-410), Compilers, Deep Learning',
        },
      ],
      experience: [
        {
          org: 'NVIDIA',
          dates: 'Summer 2024',
          role: 'Deep Learning Systems Intern',
          location: 'Santa Clara, CA',
          bullets: [
            'Optimized TensorRT-LLM KV-cache paging kernel in CUDA, boosting token throughput by 22%.',
          ],
        },
        {
          org: 'Meta',
          dates: 'Summer 2023',
          role: 'Software Engineering Intern, Ads Infra',
          location: 'Menlo Park, CA',
          bullets: [
            'Built C++ distributed feature store cache reducing RPC serialization overhead by 31%.',
          ],
        },
        {
          org: 'CMU Parallel Data Lab',
          dates: '2022 -- 2024',
          role: 'Undergraduate Researcher',
          location: 'Pittsburgh, PA',
          bullets: [
            'Implemented Raft consensus log-compaction benchmarks on NVMe-oF storage clusters.',
          ],
        },
      ],
      projects: [
        {
          name: 'MiniOS Kernel',
          stack: 'C, x86-64 Assembly',
          year: '2024',
          bullet: 'Preemptive multi-core UNIX kernel with virtual memory, syscalls, and ext2 filesystem.',
        },
        {
          name: 'RaftKV',
          stack: 'Go, gRPC',
          year: '2023',
          bullet: 'Linearizable fault-tolerant key-value store passing Jepsen network-partition tests.',
        },
      ],
      skills: [
        { label: 'Languages', value: 'C, C++, Python, Go, Rust, CUDA, x86 Assembly, SQL' },
        { label: 'Systems', value: 'Linux Kernel, PyTorch, TensorRT, Docker, gRPC, Git' },
      ],
      certifications: ['ICPC World Finals Qualifier (2024)  •  Dean’s List All Semesters'],
    },
  },

  tpl_executive_lead: {
    align: 'left',
    font: 'serif',
    smallCapsSections: true,
    nameColor: '#1e293b',
    headlineColor: '#a16207',
    accentColor: '#1e293b',
    ruleColor: '#a16207',
    headerBorderLeft: '#a16207',
    sectionOrder: ['Summary', 'Experience', 'Skills', 'Education', 'Certifications'],
    sample: {
      name: 'David Sterling',
      headline: 'VP of Engineering  •  Enterprise Cloud & AI Platform Scale',
      contact: '+1 (415) 555-0110  |  david@sterlingexec.com  |  San Francisco, CA  |  linkedin.com/in/dsterling',
      summary:
        'Technology executive with 15+ years scaling global engineering organizations (15 to 240+ engineers), driving $380M+ ARR platform reliability, and leading M&A technical integration.',
      experience: [
        {
          org: 'Snowflake',
          dates: '2021 -- Present',
          role: 'VP of Engineering, Core Data Platform',
          location: 'San Mateo, CA',
          bullets: [
            'Scaled 180-engineer org across 4 time zones delivering 99.995% SLA on petabyte-scale workloads.',
            'Led cross-functional AI/ML execution launching enterprise vector & LLM SQL primitives ($90M ARR).',
            'Cut annual cloud COGS by $18M through FinOps governance and multi-cloud capacity commitments.',
          ],
        },
        {
          org: 'Atlassian',
          dates: '2016 -- 2021',
          role: 'Senior Director of Engineering',
          location: 'San Francisco, CA',
          bullets: [
            'Directed Jira Cloud microservices decomposition serving 10M+ MAU with 4x faster deploy cadence.',
            'Built engineering ladder, Staff+ promotion rubric, and executive quarterly business reviews.',
          ],
        },
      ],
      skills: [
        { label: 'Leadership', value: 'Org Scaling (240+ FTE), P&L Ownership ($60M Budget), Board Reporting, M&A Diligence' },
        { label: 'Architecture', value: 'Multi-Cloud SaaS, Distributed Data Systems, SOC2/FedRAMP Compliance, FinOps' },
      ],
      education: [
        {
          school: 'Northwestern University — Kellogg School of Management',
          dates: '2012 -- 2014',
          degree: 'Executive MBA',
          location: 'Evanston, IL',
        },
        {
          school: 'University of Michigan',
          dates: '2005 -- 2009',
          degree: 'B.S. in Computer Engineering',
          location: 'Ann Arbor, MI',
        },
      ],
      certifications: ['Board Advisor — ScaleAI DevTools Advisory Council'],
    },
  },
}

function resolveConfig(template: Template): TemplateVisualConfig {
  if (TEMPLATE_VISUALS[template.id]) {
    return TEMPLATE_VISUALS[template.id]
  }
  const src = template.latexSource || ''
  const isSans = src.includes('helvet') || src.includes('\\sffamily')
  const isCentered = src.includes('\\begin{center}')
  return {
    ...TEMPLATE_VISUALS.tpl_default_swe,
    align: isCentered ? 'center' : 'left',
    font: isSans ? 'sans' : 'serif',
    uppercaseSections: src.includes('\\uppercase'),
  }
}

export function TemplateThumbnailPreview({ template }: { template: Template }) {
  const cfg = resolveConfig(template)
  const { sample } = cfg
  const fontClass = cfg.font === 'sans' ? 'font-sans' : 'font-serif'
  const textAlign = cfg.align === 'center' ? 'text-center' : 'text-left'

  return (
    <div
      className={`w-full h-full bg-white text-slate-900 rounded-sm shadow-xs overflow-hidden flex flex-col ${fontClass} ${cfg.dense ? 'p-2 gap-[3px]' : 'p-2.5 gap-[4px]'
        }`}
    >
      {/* Header */}
      <div
        className={`${textAlign} shrink-0 ${cfg.headerBorderLeft ? 'border-l-2 pl-2 py-0.5' : ''}`}
        style={{
          borderColor: cfg.headerBorderLeft,
          backgroundColor: cfg.headerBg,
        }}
      >
        <div
          className={`font-bold leading-tight tracking-tight ${cfg.dense ? 'text-[9.5px]' : 'text-[10.5px]'
            } ${cfg.uppercaseName ? 'uppercase tracking-wide' : ''} ${cfg.font === 'monoHeader' ? 'font-mono tracking-tighter' : ''
            }`}
          style={{ color: cfg.nameColor || '#0f172a' }}
        >
          {sample.name}
        </div>
        {sample.headline && (
          <div
            className="text-[5.2px] font-semibold leading-tight mt-[1px]"
            style={{ color: cfg.headlineColor || '#475569' }}
          >
            {sample.headline}
          </div>
        )}
        <div className="text-[4.3px] text-slate-600 leading-tight mt-[1.5px] truncate">
          {sample.contact}
        </div>
      </div>

      {/* Sections */}
      <div className={`flex-1 flex flex-col ${cfg.dense ? 'gap-[3px]' : 'gap-[4.5px]'} overflow-hidden`}>
        {cfg.sectionOrder.map((sec) => (
          <div key={sec} className="shrink-0">
            <div
              className={`font-bold leading-none pb-[1px] mb-[2px] border-b ${cfg.dense ? 'text-[5px]' : 'text-[5.5px]'
                } ${cfg.uppercaseSections || cfg.smallCapsSections ? 'uppercase tracking-wider' : ''}`}
              style={{
                color: cfg.accentColor || '#0f172a',
                borderColor: cfg.ruleColor || '#1e293b',
              }}
            >
              {sec === 'Skills' ? 'Technical Skills' : sec}
            </div>

            {sec === 'Summary' && sample.summary && (
              <p className="text-[4.3px] leading-[1.28] text-slate-700">{sample.summary}</p>
            )}

            {sec === 'Education' && (
              <div className="space-y-[2px]">
                {sample.education.map((edu, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline text-[4.7px] font-semibold text-slate-900">
                      <span>{edu.school}</span>
                      <span className="font-normal text-slate-600 shrink-0 ml-1">{edu.dates}</span>
                    </div>
                    <div className="flex justify-between items-baseline text-[4.3px] italic text-slate-600">
                      <span className="truncate">{edu.degree}</span>
                      <span className="shrink-0 ml-1">{edu.location}</span>
                    </div>
                    {edu.details && (
                      <div className="text-[4px] text-slate-600 leading-[1.2] mt-[0.5px]">
                        {edu.details}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {sec === 'Experience' && (
              <div className="space-y-[2.5px]">
                {sample.experience.map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline text-[4.7px] font-semibold text-slate-900">
                      <span>{exp.org}</span>
                      <span className="font-normal text-slate-600 shrink-0 ml-1">{exp.dates}</span>
                    </div>
                    <div className="flex justify-between items-baseline text-[4.3px] italic text-slate-600">
                      <span>{exp.role}</span>
                      <span>{exp.location}</span>
                    </div>
                    <ul className="list-disc pl-2 mt-[0.5px] space-y-[0.5px] text-[4.15px] leading-[1.22] text-slate-700">
                      {exp.bullets.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {sec === 'Projects' && sample.projects && (
              <div className="space-y-[2px]">
                {sample.projects.map((proj, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline text-[4.5px] text-slate-900">
                      <span>
                        <strong className="font-semibold">{proj.name}</strong> |{' '}
                        <span className="italic text-slate-600">{proj.stack}</span>
                      </span>
                      <span className="text-slate-600 shrink-0 ml-1">{proj.year}</span>
                    </div>
                    <ul className="list-disc pl-2 mt-[0.5px] text-[4.15px] leading-[1.22] text-slate-700">
                      <li>{proj.bullet}</li>
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {sec === 'Skills' && (
              <div className="text-[4.25px] leading-[1.25] text-slate-700 space-y-[0.5px]">
                {sample.skills.map((sk, i) => (
                  <div key={i}>
                    <strong className="text-slate-900">{sk.label}:</strong> {sk.value}
                  </div>
                ))}
              </div>
            )}

            {sec === 'Certifications' && sample.certifications && (
              <div className="text-[4.2px] leading-[1.25] text-slate-700">
                {sample.certifications.join('  •  ')}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
