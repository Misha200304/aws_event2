export type MediaId =
  | 'M01'
  | 'M02'
  | 'M03'
  | 'M04'
  | 'M05'
  | 'M06'
  | 'M07'
  | 'M08';

export type MediaFit = 'cover' | 'contain';

export type MediaFocalPoint =
  | 'center'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

export interface MediaRecord {
  id: MediaId;
  label: string;
  ratio: '3:1' | '16:9' | '4:5' | '2:1' | '4:3' | '3:2';
  width: number;
  height: number;
  fit: MediaFit;
  focalPoint: MediaFocalPoint;
  src: string;
  alt: string;
  /** Expected file location under /public/images/ when supplied */
  plannedFile: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface WorkItem {
  id: string;
  mediaId: 'M03' | 'M04' | 'M05';
  kind: 'Concept work' | 'Client work';
  title: string;
  deliverable: string;
  span: 'half' | 'full';
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  exampleQuestion: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FieldNoteItem {
  id: string;
  mediaId: 'M07' | 'M08';
  status: 'Draft' | 'Published';
  title: string;
  href?: string;
}

export interface VerifiedLink {
  label: string;
  href: string;
}

export interface SiteContent {
  /**
   * Single draft toggle.
   * When true: empty media frames stay visible, Field notes drafts render,
   * and [PUBLIC EMAIL] displays as a plain draft field.
   * When false: missing optional media hides, empty sections collapse,
   * the AEON text mark stays if M01 is absent, and verified contact email is required.
   */
  isDraft: boolean;
  brand: {
    name: string;
    fullTitle: string;
  };
  navigation: NavItem[];
  primaryCta: {
    label: string;
    href: string;
  };
  hero: {
    headlineLineOne: string;
    headlineLineTwo: string;
    supportingCopy: string;
    primaryAction: {
      label: string;
      href: string;
    };
    secondaryAction: {
      label: string;
      href: string;
    };
  };
  showcase: {
    mediaId: 'M02';
    title: string;
    caption: string;
  };
  work: {
    heading: string;
    items: WorkItem[];
  };
  services: {
    heading: string;
    items: ServiceItem[];
    processSteps: string[];
  };
  studio: {
    heading: string;
    mediaId: 'M06';
    body: string;
    note: string;
  };
  faq: {
    heading: string;
    items: FaqItem[];
  };
  fieldNotes: {
    heading: string;
    items: FieldNoteItem[];
  };
  contact: {
    heading: string;
    supportingCopy: string;
    /** Populate with a verified founder email before switching isDraft to false. */
    publicEmail: string;
    draftEmailPlaceholder: string;
  };
  footer: {
    backToTopLabel: string;
    /** Add verified external links only when real URLs are ready. */
    verifiedLinks: VerifiedLink[];
  };
  media: Record<MediaId, MediaRecord>;
}

export const siteContent: SiteContent = {
  isDraft: true,
  brand: {
    name: 'AEON',
    fullTitle: 'AEON — Creative and performance marketing',
  },
  navigation: [
    {label: 'Work', href: '#work'},
    {label: 'Services', href: '#services'},
    {label: 'Studio', href: '#studio'},
    {label: 'FAQ', href: '#faq'},
  ],
  primaryCta: {
    label: 'Start a project',
    href: '#contact',
  },
  hero: {
    headlineLineOne: 'Ad creative you can test.',
    headlineLineTwo: 'Media buying you can measure.',
    supportingCopy:
      'We design static ads, run Meta campaigns and check what happens after the click.',
    primaryAction: {
      label: 'Explore our work',
      href: '#work',
    },
    secondaryAction: {
      label: 'How we work',
      href: '#services',
    },
  },
  showcase: {
    mediaId: 'M02',
    title: 'Campaign showcase',
    caption: 'Silent frame reserved for a campaign overview once a reel is supplied.',
  },
  work: {
    heading: 'Selected work',
    items: [
      {
        id: 'coffee-subscription',
        mediaId: 'M03',
        kind: 'Concept work',
        title: 'Coffee subscription',
        deliverable: 'Static ad series',
        span: 'half',
      },
      {
        id: 'tennis-club',
        mediaId: 'M04',
        kind: 'Concept work',
        title: 'Tennis club',
        deliverable: 'Trial campaign',
        span: 'half',
      },
      {
        id: 'skincare-landing',
        mediaId: 'M05',
        kind: 'Concept work',
        title: 'Skincare',
        deliverable: 'Landing page study',
        span: 'full',
      },
    ],
  },
  services: {
    heading: 'Services',
    items: [
      {
        number: '01',
        title: 'Static ad creative',
        summary:
          'We develop different hooks and layouts for one offer. Which message earns attention?',
        deliverables: [
          'Hook variations written around one clear offer',
          'Static ad layouts sized for primary Meta placements',
          'Visual hierarchy notes separating message from design',
          'Clean source files ready to test in rotation',
        ],
        exampleQuestion:
          'Which message earns attention before someone scrolls past?',
      },
      {
        number: '02',
        title: 'Meta Ads',
        summary:
          'We set up campaigns, review spend and compare results. Which ads bring qualified inquiries?',
        deliverables: [
          'Campaign and ad set structure inside your own account',
          'Placement and audience setup aligned with the offer',
          'Spend monitoring and side-by-side creative comparisons',
          'Plain-English review of what to pause and what to keep testing',
        ],
        exampleQuestion:
          'Which ads bring qualified inquiries instead of low-intent clicks?',
      },
      {
        number: '03',
        title: 'Funnel strategy',
        summary:
          'We review the path from ad to landing page to checkout. Where do people leave?',
        deliverables: [
          'Message-match review between ad creative and landing page',
          'Step-by-step audit of page clarity, forms and checkout flow',
          'Identification of drop-off points after the initial click',
          'Focused test hypotheses for the next iteration',
        ],
        exampleQuestion:
          'Where do people leave after clicking the ad?',
      },
    ],
    processSteps: ['Brief', 'Create', 'Test', 'Review'],
  },
  studio: {
    heading: 'Studio',
    mediaId: 'M06',
    body: 'We’re a two-person team. We start with one audience, one offer and a question the campaign can answer.',
    note: 'Creative direction, campaign setup and post-click review stay in the same hands from the first brief to the review.',
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        id: 'begin',
        question: 'What do you need to begin?',
        answer:
          'Send a short description of the offer, who it is intended for and where the ad click currently lands. If you have previous ads or a specific question to test, include those as well.',
      },
      {
        id: 'creative-separately',
        question: 'Can we order static creative separately?',
        answer:
          'Yes. Static ad creative can be scoped on its own when media buying is already handled in-house. We agree on the offer, placements and testing question before design starts.',
      },
      {
        id: 'media-spend',
        question: 'How is media spend handled?',
        answer:
          'Media spend is billed directly inside your own Meta ad account. Account ownership and historical campaign data remain yours, and commercial terms are confirmed directly with the founders.',
      },
      {
        id: 'reporting',
        question: 'Which results do you report?',
        answer:
          'We report the numbers connected to the question being tested, from attention and click quality through to inquiries or checkouts. Reviews separate ad performance from landing page behavior.',
      },
    ],
  },
  fieldNotes: {
    heading: 'Field notes',
    items: [
      {
        id: 'three-hooks',
        mediaId: 'M07',
        status: 'Draft',
        title: 'Writing three hooks for one offer',
      },
      {
        id: 'after-ad-click',
        mediaId: 'M08',
        status: 'Draft',
        title: 'What to check after an ad click',
      },
    ],
  },
  contact: {
    heading: 'What are you trying to sell?',
    supportingCopy:
      'Share the offer, current channel and the question you want a test to answer.',
    publicEmail: '',
    draftEmailPlaceholder: '[PUBLIC EMAIL]',
  },
  footer: {
    backToTopLabel: 'Back to top',
    verifiedLinks: [],
  },
  media: {
    M01: {
      id: 'M01',
      label: 'Brand object',
      ratio: '3:1',
      width: 1200,
      height: 400,
      fit: 'contain',
      focalPoint: 'center',
      src: '',
      alt: '',
      plannedFile: '/images/brand.webp',
    },
    M02: {
      id: 'M02',
      label: 'Campaign reel cover',
      ratio: '16:9',
      width: 1920,
      height: 1080,
      fit: 'cover',
      focalPoint: 'center',
      src: '',
      alt: '',
      plannedFile: '/images/reel.webp',
    },
    M03: {
      id: 'M03',
      label: 'Coffee ad series',
      ratio: '4:5',
      width: 1080,
      height: 1350,
      fit: 'cover',
      focalPoint: 'center',
      src: '',
      alt: '',
      plannedFile: '/images/coffee.webp',
    },
    M04: {
      id: 'M04',
      label: 'Tennis club campaign',
      ratio: '4:5',
      width: 1080,
      height: 1350,
      fit: 'cover',
      focalPoint: 'center',
      src: '',
      alt: '',
      plannedFile: '/images/tennis.webp',
    },
    M05: {
      id: 'M05',
      label: 'Landing page study',
      ratio: '2:1',
      width: 2000,
      height: 1000,
      fit: 'contain',
      focalPoint: 'center',
      src: '',
      alt: '',
      plannedFile: '/images/landing.webp',
    },
    M06: {
      id: 'M06',
      label: 'Founders',
      ratio: '4:3',
      width: 1600,
      height: 1200,
      fit: 'cover',
      focalPoint: 'center',
      src: '',
      alt: '',
      plannedFile: '/images/studio.webp',
    },
    M07: {
      id: 'M07',
      label: 'Article cover 01',
      ratio: '3:2',
      width: 1200,
      height: 800,
      fit: 'cover',
      focalPoint: 'center',
      src: '',
      alt: '',
      plannedFile: '/images/hooks.webp',
    },
    M08: {
      id: 'M08',
      label: 'Article cover 02',
      ratio: '3:2',
      width: 1200,
      height: 800,
      fit: 'cover',
      focalPoint: 'center',
      src: '',
      alt: '',
      plannedFile: '/images/clicks.webp',
    },
  },
};
