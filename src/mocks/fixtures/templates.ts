import { Template } from '@/types/template'

export const mockTemplates: Template[] = [
  {
    id: 'tpl_default_swe',
    name: 'Modern Software Engineer',
    slug: 'modern-swe',
    description: 'ATS-optimized single column layout with clear hierarchy, Computer Modern font, and high ATS readability.',
    category: 'Engineering',
    isDefault: true,
    isActive: true,
    latexSource: `\\documentclass[letterpaper,10pt]{article}
\\usepackage[margin=0.7in]{geometry}
\\usepackage{hyperref}
\\usepackage{enumitem}

\\pagestyle{empty}
\\raggedbottom
\\raggedright

\\begin{document}

{\\Huge \\textbf{{{FULL_NAME}}}}\\\\
\\vspace{3pt}
{{CONTACT_BLOCK}}

\\vspace{10pt}
\\section*{Professional Summary}
\\hrule
\\vspace{4pt}
{{SUMMARY}}

\\vspace{10pt}
\\section*{Technical Skills}
\\hrule
\\vspace{4pt}
{{SKILLS_BLOCK}}

\\vspace{10pt}
\\section*{Experience}
\\hrule
\\vspace{4pt}
{{EXPERIENCE_BLOCK}}

\\vspace{10pt}
\\section*{Education}
\\hrule
\\vspace{4pt}
{{EDUCATION_BLOCK}}

\\vspace{10pt}
\\section*{Projects}
\\hrule
\\vspace{4pt}
{{PROJECTS_BLOCK}}

\\end{document}
`,
    placeholders: [
      '{{FULL_NAME}}',
      '{{CONTACT_BLOCK}}',
      '{{SUMMARY}}',
      '{{SKILLS_BLOCK}}',
      '{{EXPERIENCE_BLOCK}}',
      '{{EDUCATION_BLOCK}}',
      '{{PROJECTS_BLOCK}}',
    ],
  },
  {
    id: 'tpl_academic',
    name: 'Academic & Research Scholar',
    slug: 'academic-research',
    description: 'Two-page compatible layout with publication, research credentials, and thesis honors blocks.',
    category: 'Research',
    isDefault: true,
    isActive: false,
    latexSource: `\\documentclass[letterpaper,11pt]{article}
\\usepackage[margin=0.8in]{geometry}
\\usepackage{hyperref}

\\pagestyle{empty}

\\begin{document}

\\begin{center}
{\\Large \\textbf{{{FULL_NAME}}}}\\\\[3pt]
{{CONTACT_BLOCK}}
\\end{center}

\\section*{Research Summary}
\\hrule
\\vspace{4pt}
{{SUMMARY}}

\\section*{Education & Honors}
\\hrule
\\vspace{4pt}
{{EDUCATION_BLOCK}}

\\section*{Academic Experience}
\\hrule
\\vspace{4pt}
{{EXPERIENCE_BLOCK}}

\\section*{Core Competencies}
\\hrule
\\vspace{4pt}
{{SKILLS_BLOCK}}

\\section*{Certifications & Grants}
\\hrule
\\vspace{4pt}
{{CERTIFICATIONS_BLOCK}}

\\end{document}
`,
    placeholders: [
      '{{FULL_NAME}}',
      '{{CONTACT_BLOCK}}',
      '{{SUMMARY}}',
      '{{EDUCATION_BLOCK}}',
      '{{EXPERIENCE_BLOCK}}',
      '{{SKILLS_BLOCK}}',
      '{{CERTIFICATIONS_BLOCK}}',
    ],
  },
  {
    id: 'tpl_minimalist',
    name: 'Executive Minimalist',
    slug: 'executive-minimalist',
    description: 'Compact typography maximizing quantified impact metrics, revenue leadership, and board summaries.',
    category: 'Executive',
    isDefault: true,
    isActive: false,
    latexSource: `\\documentclass[letterpaper,10pt]{article}
\\usepackage[margin=0.65in]{geometry}
\\usepackage{hyperref}

\\pagestyle{empty}

\\begin{document}

{\\LARGE \\textbf{{{FULL_NAME}}}}\\\\
{{CONTACT_BLOCK}}

\\vspace{8pt}
\\section*{Executive Profile}
{{SUMMARY}}

\\vspace{8pt}
\\section*{Leadership & Professional Experience}
{{EXPERIENCE_BLOCK}}

\\vspace{8pt}
\\section*{Strategic Competencies}
{{SKILLS_BLOCK}}

\\vspace{8pt}
\\section*{Education & Credentials}
{{EDUCATION_BLOCK}}

\\end{document}
`,
    placeholders: [
      '{{FULL_NAME}}',
      '{{CONTACT_BLOCK}}',
      '{{SUMMARY}}',
      '{{EXPERIENCE_BLOCK}}',
      '{{SKILLS_BLOCK}}',
      '{{EDUCATION_BLOCK}}',
    ],
  },
  {
    id: 'tpl_custom_faang',
    name: 'Senior Systems Architect (Custom)',
    slug: 'custom-faang-systems',
    description: 'Tuned for distributed systems roles with extended technical stack matrix and patent citations.',
    category: 'Engineering',
    isDefault: false,
    isActive: false,
    latexSource: `\\documentclass[letterpaper,10pt]{article}
\\usepackage[margin=0.7in]{geometry}
\\usepackage{hyperref}

\\begin{document}

{\\huge \\textbf{{{FULL_NAME}}}}\\\\
{{CONTACT_BLOCK}}

\\section*{Target Summary}
{{SUMMARY}}

\\section*{Infrastructure Experience}
{{EXPERIENCE_BLOCK}}

\\section*{System Design & Skills}
{{SKILLS_BLOCK}}

\\section*{Selected Projects}
{{PROJECTS_BLOCK}}

\\section*{Education}
{{EDUCATION_BLOCK}}

\\end{document}
`,
    placeholders: [
      '{{FULL_NAME}}',
      '{{CONTACT_BLOCK}}',
      '{{SUMMARY}}',
      '{{EXPERIENCE_BLOCK}}',
      '{{SKILLS_BLOCK}}',
      '{{PROJECTS_BLOCK}}',
      '{{EDUCATION_BLOCK}}',
    ],
  },
  {
    id: 'tpl_harvard_classic',
    name: 'Harvard Classic ATS',
    slug: 'harvard-classic',
    description:
      'Timeless Ivy League & consulting single-column format with Times typography, crisp section rules, and maximum ATS parser accuracy.',
    category: 'Corporate',
    isDefault: true,
    isActive: false,
    latexSource: `\\documentclass[letterpaper,10.5pt]{article}
\\usepackage[T1]{fontenc}
\\usepackage{mathptmx}
\\usepackage{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\geometry{left=0.6in,top=0.5in,right=0.6in,bottom=0.5in}
\\pagestyle{empty}
\\begin{document}
\\begin{center}
  {\\LARGE \\bfseries \\MakeUppercase{{{FULL_NAME}}}} \\\\ \\vspace{3pt}
  \\small {{LINKS_BLOCK}}
\\end{center}
{{SUMMARY_BLOCK}}
{{EDUCATION_BLOCK}}
{{EXPERIENCE_BLOCK}}
{{PROJECTS_BLOCK}}
{{SKILLS_BLOCK}}
{{CERTIFICATIONS_BLOCK}}
\\end{document}
`,
    placeholders: [
      '{{FULL_NAME}}',
      '{{LINKS_BLOCK}}',
      '{{SUMMARY_BLOCK}}',
      '{{EDUCATION_BLOCK}}',
      '{{EXPERIENCE_BLOCK}}',
      '{{PROJECTS_BLOCK}}',
      '{{SKILLS_BLOCK}}',
      '{{CERTIFICATIONS_BLOCK}}',
    ],
  },
  {
    id: 'tpl_wso_finance',
    name: 'Wall Street & Quant (WSO)',
    slug: 'wso-finance',
    description:
      'High-density, conservative 1-page format modeled after Wall Street Oasis for investment banking, quant finance, and corporate strategy.',
    category: 'Finance',
    isDefault: true,
    isActive: false,
    latexSource: `\\documentclass[letterpaper,10pt]{article}
\\usepackage[T1]{fontenc}
\\usepackage{mathptmx}
\\usepackage{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\geometry{left=0.45in,top=0.4in,right=0.45in,bottom=0.4in}
\\pagestyle{empty}
\\begin{document}
\\begin{center}
  {\\Large \\bfseries {{FULL_NAME}}} \\\\ \\vspace{2pt}
  \\footnotesize {{LINKS_BLOCK}}
\\end{center}
{{EDUCATION_BLOCK}}
{{EXPERIENCE_BLOCK}}
{{PROJECTS_BLOCK}}
{{SKILLS_BLOCK}}
{{CERTIFICATIONS_BLOCK}}
{{SUMMARY_BLOCK}}
\\end{document}
`,
    placeholders: [
      '{{FULL_NAME}}',
      '{{LINKS_BLOCK}}',
      '{{EDUCATION_BLOCK}}',
      '{{EXPERIENCE_BLOCK}}',
      '{{PROJECTS_BLOCK}}',
      '{{SKILLS_BLOCK}}',
      '{{CERTIFICATIONS_BLOCK}}',
      '{{SUMMARY_BLOCK}}',
    ],
  },
  {
    id: 'tpl_awesome_modern',
    name: 'Awesome-CV Modern',
    slug: 'awesome-modern',
    description:
      'ATS-safe adaptation of the popular Awesome-CV design with clean sans-serif typography, slate-teal accents, and crisp hierarchy.',
    category: 'Engineering',
    isDefault: true,
    isActive: false,
    latexSource: `\\documentclass[letterpaper,10pt]{article}
\\usepackage[T1]{fontenc}
\\usepackage[scaled=0.95]{helvet}
\\renewcommand{\\familydefault}{\\sfdefault}
\\usepackage{geometry}
\\usepackage{xcolor}
\\usepackage[hidelinks]{hyperref}
\\geometry{left=0.55in,top=0.5in,right=0.55in,bottom=0.5in}
\\pagestyle{empty}
\\begin{document}
\\begin{flushleft}
  {\\Huge \\bfseries {{FULL_NAME}}} \\\\ \\vspace{3pt}
  {\\normalsize \\textbf{{{HEADLINE}}}} \\\\ \\vspace{4pt}
  \\small {{LINKS_BLOCK}}
\\end{flushleft}
{{SUMMARY_BLOCK}}
{{EXPERIENCE_BLOCK}}
{{PROJECTS_BLOCK}}
{{SKILLS_BLOCK}}
{{EDUCATION_BLOCK}}
{{CERTIFICATIONS_BLOCK}}
\\end{document}
`,
    placeholders: [
      '{{FULL_NAME}}',
      '{{HEADLINE}}',
      '{{LINKS_BLOCK}}',
      '{{SUMMARY_BLOCK}}',
      '{{EXPERIENCE_BLOCK}}',
      '{{PROJECTS_BLOCK}}',
      '{{SKILLS_BLOCK}}',
      '{{EDUCATION_BLOCK}}',
      '{{CERTIFICATIONS_BLOCK}}',
    ],
  },
  {
    id: 'tpl_deedy_compact',
    name: 'Deedy High-Density Tech',
    slug: 'deedy-compact',
    description:
      'Space-efficient, ATS-safe single-column adaptation of Deedy-Resume built for CS students, interns, and engineers with dense projects.',
    category: 'Engineering',
    isDefault: true,
    isActive: false,
    latexSource: `\\documentclass[letterpaper,10pt]{article}
\\usepackage[T1]{fontenc}
\\usepackage{lmodern}
\\usepackage{geometry}
\\usepackage[hidelinks]{hyperref}
\\geometry{left=0.42in,top=0.38in,right=0.42in,bottom=0.38in}
\\pagestyle{empty}
\\begin{document}
\\begin{center}
  {\\Huge \\sffamily {{FULL_NAME}}} \\\\ \\vspace{2pt}
  {\\small {{HEADLINE}}} \\\\ \\vspace{2pt}
  \\footnotesize {{LINKS_BLOCK}}
\\end{center}
{{EDUCATION_BLOCK}}
{{EXPERIENCE_BLOCK}}
{{PROJECTS_BLOCK}}
{{SKILLS_BLOCK}}
{{CERTIFICATIONS_BLOCK}}
{{SUMMARY_BLOCK}}
\\end{document}
`,
    placeholders: [
      '{{FULL_NAME}}',
      '{{HEADLINE}}',
      '{{LINKS_BLOCK}}',
      '{{EDUCATION_BLOCK}}',
      '{{EXPERIENCE_BLOCK}}',
      '{{PROJECTS_BLOCK}}',
      '{{SKILLS_BLOCK}}',
      '{{CERTIFICATIONS_BLOCK}}',
      '{{SUMMARY_BLOCK}}',
    ],
  },
]
