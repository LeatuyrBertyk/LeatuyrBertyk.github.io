export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'email' | 'cv';
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightItem {
  period: string;
  title: string;
  detail: string;
}

export const SITE = {
  name: 'Phan Gia Lộc',
  englishName: 'Gia-Loc Phan',
  handle: 'LeatuyrBertyk',
  monogram: 'PGL',
  /**
   * Optional portrait path relative to `public/` (e.g., '/avatar.jpg').
   * Leave as `null` to display the formal typographic monogram placeholder.
   */
  avatar: null as string | null,
  role: 'Undergraduate Honors Student (25CNTN)',
  roleShort: '2nd-Year B.S. Honors Student (25CNTN)',
  department: 'Faculty of Information Technology',
  institution: 'University of Science, VNU-HCM (HCMUS)',
  location: 'Ho Chi Minh City, Vietnam',
  tagline: 'Aspiring AI Research Engineer — Olympiad Mathematics, Systems C++, and Machine Learning.',
  description:
    'Academic and engineering portfolio of Phan Gia Lộc (LeatuyrBertyk), 2nd-year Honors Computer Science student at University of Science, VNU-HCM (HCMUS).',
  email: 'phangialoc07@gmail.com',
  github: 'https://github.com/LeatuyrBertyk',
  linkedin: 'https://www.linkedin.com/in/gia-loc-phan-256510304/',
  cvPdfPath: '/CV.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Writing & Notes', href: '/writing' },
  { label: 'CV', href: '/cv' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    href: SITE.github,
    handle: 'LeatuyrBertyk',
    icon: 'github',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: SITE.linkedin,
    handle: 'gia-loc-phan',
    icon: 'linkedin',
    external: true,
  },
  {
    label: 'Email',
    href: `mailto:${SITE.email}`,
    handle: SITE.email,
    icon: 'email',
    external: false,
  },
  {
    label: 'Curriculum Vitae',
    href: '/cv',
    handle: 'HTML & PDF',
    icon: 'cv',
    external: false,
  },
];

export const RESEARCH_INTERESTS = [
  {
    area: 'Machine Learning & Deep Learning',
    description:
      'Statistical learning theory, probabilistic graphical models, neural representation learning, and first-principles implementations.',
  },
  {
    area: 'Agentic AI & Computer Vision',
    description:
      'Structured tool-calling pipelines, source-grounded academic reasoning agents, and compact vision/multimodal architectures.',
  },
  {
    area: 'Algorithms & Systems Engineering',
    description:
      'On-disk storage engines, data compression, string matching, and low-level C++ systems with predictable memory and I/O behavior.',
  },
  {
    area: 'Olympiad & Pure Mathematics',
    description:
      'Combinatorics, algebra, number theory, olympiad geometry, and mathematical foundations of cryptography.',
  },
];

export const SELECTED_HIGHLIGHTS: HighlightItem[] = [
  {
    period: '2025 – Present',
    title: 'Honors Program (25CNTN), HCMUS',
    detail:
      '2nd-year undergraduate in the Honors Program, Faculty of Information Technology, University of Science, VNU-HCM.',
  },
  {
    period: '2026',
    title: 'Zalo AI Challenge — LifeMate Track',
    detail:
      'Competed on team AIO_HacDaiBangBang building a Vietnamese voice-to-action multi-step tool-calling agent under a strict 6B parameter budget.',
  },
  {
    period: '2025 – 2026',
    title: 'Stanford CS229 & Student AI Olympiad Preparation',
    detail:
      'Completed Stanford CS229 lecture derivations and problem sets alongside structured preparation for the Student AI Olympiad.',
  },
  {
    period: '2025',
    title: 'Vietnam Mathematical Olympiad (VMO / HSGQG Toán)',
    detail:
      'National Third Prize winner representing Hoang Le Kha High School for the Gifted, Tay Ninh.',
  },
];

export const CV_DATA = {
  education: [
    {
      period: '2025 – Present',
      institution: 'University of Science, VNU-HCM (HCMUS)',
      location: 'Ho Chi Minh City, Vietnam',
      degree: 'B.S. in Computer Science — Honors Program (25CNTN)',
      details: [
        'Faculty of Information Technology (FIT).',
        'Relevant coursework: Data Structures & Algorithms, Combinatorial Mathematics, Computer Networks, Linear Algebra, Probability & Statistics, Machine Learning.',
      ],
    },
    {
      period: '2022 – 2025',
      institution: 'Hoang Le Kha High School for the Gifted',
      location: 'Tay Ninh, Vietnam',
      degree: 'Specialized Mathematics Track',
      details: [
        'Member of the provincial national-olympiad mathematics team.',
      ],
    },
  ],
  honors: [
    {
      year: '2025',
      title: 'Third Prize — Vietnam Mathematical Olympiad (VMO / HSGQG Toán)',
      issuer: 'Ministry of Education and Training, Vietnam',
    },
    {
      year: '2026',
      title: 'Competitor — Zalo AI Challenge (LifeMate Track)',
      issuer: 'Zalo AI (Team AIO_HacDaiBangBang)',
    },
    {
      year: '2026',
      title: 'Student AI Olympiad Preparation Cohort',
      issuer: 'University of Science, VNU-HCM',
    },
  ],
  independentStudy: [
    {
      period: '2025 – 2026',
      title: 'Stanford CS229: Machine Learning',
      detail:
        'Completed lecture derivations and problem sets covering generalized linear models, generative discriminant analysis, SVMs, EM algorithm, and learning theory.',
    },
    {
      period: '2026',
      title: 'Agentic AI Mini-Course (HCMUS)',
      detail:
        'Built structured multi-stage tool-calling and source-grounded document agents following deterministic harness principles.',
    },
  ],
  skills: [
    {
      group: 'Languages',
      items: ['C++', 'C', 'Python', 'TypeScript / JavaScript', 'SQL', 'LaTeX', 'Typst'],
    },
    {
      group: 'AI / Machine Learning',
      items: ['PyTorch', 'NumPy', 'scikit-learn', 'Pandas', 'Matplotlib', 'LoRA Fine-Tuning', 'Agentic Workflows'],
    },
    {
      group: 'Systems & Web',
      items: ['Linux (Ubuntu / Sway)', 'FastAPI', 'SQLite / SQLAlchemy', 'React', 'Tailwind CSS', 'Astro', 'Git'],
    },
    {
      group: 'Developer Environment',
      items: ['Neovim', 'Zed', 'Fish Shell', 'tmux', 'Quarto', 'CMake / GCC'],
    },
  ],
};
