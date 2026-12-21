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

export interface StatItem {
  label: string;
  value: string;
  caption: string;
}

export const PROFILE_STATS: StatItem[] = [
  {
    label: 'Program',
    value: '25CNTN',
    caption: 'FIT Honors · HCMUS',
  },
  {
    label: 'Olympiad',
    value: 'VMO 2025',
    caption: 'National Third Prize',
  },
  {
    label: 'Focus',
    value: 'AI & Systems',
    caption: 'ML · Math · C++',
  },
];

export interface EducationEntry {
  emblem: 'hcmus' | 'hlk';
  institution: string;
  program: string;
  period: string;
}

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    emblem: 'hcmus',
    institution: 'VNUHCM - University of Science',
    program: 'Faculty of Information Technology | Honors Program (25CNTN)',
    period: '2025 - Present',
  },
  {
    emblem: 'hlk',
    institution: 'Hoang Le Kha High School for the Gifted, Tay Ninh',
    program: 'Specialized in Mathematics | TK29',
    period: '2022 - 2025',
  },
];

export const SITE = {
  name: 'Phan Gia Lộc',
  englishName: 'Gia-Loc Phan',
  handle: 'LeatuyrBertyk',
  monogram: 'PGL',
  /**
   * Optional portrait path relative to `public/` (e.g., '/avatar.jpg').
   * Leave as `null` to display the abstract Deep Learning SVG artwork.
   */
  avatar: null as string | null,
  role: 'Honors Student in Information Technology (25CNTN)',
  roleShort: 'B.S. Honors Student (25CNTN)',
  department: 'Faculty of Information Technology',
  institution: 'University of Science, VNU-HCM (HCMUS)',
  location: 'Ho Chi Minh City, Vietnam',
  tagline: 'Aspiring AI Research Engineer — Olympiad Mathematics, Systems C++, and Machine Learning.',
  description:
    'Academic and engineering portfolio of Phan Gia Lộc (LeatuyrBertyk), Honors Student in Information Technology (25CNTN) at University of Science, VNU-HCM (HCMUS).',
  email: 'phangialoc07@gmail.com',
  github: 'https://github.com/LeatuyrBertyk',
  linkedin: 'https://www.linkedin.com/in/gia-loc-phan-256510304/',
  kaggle: 'https://www.kaggle.com/phangialoc',
  cvPdfPath: '/CV.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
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

export interface FocusCard {
  title: string;
  description: string;
  tone: 'sky' | 'emerald' | 'indigo';
  icon: 'brain-circuit' | 'terminal' | 'sigma';
}

export const FOCUS_CARDS: FocusCard[] = [
  {
    title: 'AI & Research',
    description:
      'Machine Learning, Deep Learning, Computer Vision, and Reinforcement Learning.',
    tone: 'sky',
    icon: 'brain-circuit',
  },
  {
    title: 'Systems & Code',
    description:
      'C++, Python, algorithms, data structures, and Linux/terminal tooling.',
    tone: 'emerald',
    icon: 'terminal',
  },
  {
    title: 'Math Foundation',
    description:
      'Combinatorics, Probability, Linear Algebra, and Olympiad geometry/number theory.',
    tone: 'indigo',
    icon: 'sigma',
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

export interface SelfStudyItem {
  label: string;
  detail: string;
}

export const HONORS_AND_AWARDS: HighlightItem[] = [
  {
    period: '2025',
    title: 'National Third Prize — Vietnam Mathematical Olympiad',
    detail: 'Awarded by the Ministry of Education and Training, Vietnam.',
  },
];

export const SELF_STUDY_ITEMS: SelfStudyItem[] = [
  {
    label: 'Machine Learning',
    detail:
      'Self-study of Stanford CS229 lecture notes & problem sets: Linear/Logistic Regression, GLMs, Gaussian Discriminant Analysis (GDA), Naive Bayes, SVMs, Decision Trees, Neural Networks, K-Means, GMMs & EM Algorithm, PCA, ICA, Factor Analysis, Learning Theory, and Reinforcement Learning.',
  },
  {
    label: 'Computer Vision',
    detail:
      'Self-study of Stanford CS231n lecture notes & assignments: Image Classification, Linear Classifiers, Loss Functions & Optimization, Backpropagation, CNNs, Object Detection & Segmentation, RNNs/Transformers, Visualization, and Generative Models.',
  },
  {
    label: 'Zalo AI Challenge',
    detail:
      'Competitor in the LifeMate track (2026) — designing a Vietnamese voice-driven, multi-step tool-use AI agent pipeline.',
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
      degree: 'Specialized in Mathematics | TK29',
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
      title: 'Student AI Olympiad Preparation Cohort',
      issuer: 'University of Science, VNU-HCM',
    },
  ],
  independentStudy: [
    {
      period: 'Self-Study',
      title: 'Stanford CS229 Lecture Notes & Problem Sets',
      detail:
        'Independent study covering generalized linear models, generative discriminant analysis, SVMs, EM algorithm, and statistical learning foundations.',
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
