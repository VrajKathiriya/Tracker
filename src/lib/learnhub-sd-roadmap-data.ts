export type SdChangeType = 'keep' | 'keep_upgrade' | 'upgrade' | 'new';

export interface SdLink {
  label: string;
  url: string;
  tag?: 'Core' | 'Deep Dive' | 'Interview' | 'Refresher' | 'Python' | 'Problem' | 'Optional';
}

export interface SdCompanionLink {
  title: string;
  provider: string;
  url: string;
  note: string;
}

export interface SdRoadmapStep {
  id: string;
  stepNumber: number;
  phaseNumber: 1 | 2 | 3;
  phaseLabel: string;
  timing: string;
  changeType: SdChangeType;
  changeLabel: string;
  orderAdvice: string;
  title: string;
  primaryCourseName: string;
  primaryUrl: string;
  lessonScope: string;
  description: string;
  whyItMatters: string;
  moduleLinks: SdLink[];
  extraLinksLabel?: string;
  extraLinks?: SdLink[];
  companionExternal?: SdCompanionLink;
  tags: string[];
}

export interface SdSkipItem {
  title: string;
  url: string;
  size: string;
  verdict: 'Skip' | 'Defer' | 'Cherry-Pick Only' | 'Post-Offer';
  reason: string;
}

export interface SdRoadmapConfig {
  id: 'hld' | 'lld';
  trackId: 'learnhub_hld' | 'learnhub_lld';
  title: string;
  subtitle: string;
  badgeText: string;
  trackUrl: string;
  trackButtonLabel: string;
  sourceNote: string;
  scopeStat: string;
  totalHoursLabel: string;
  phaseFilterLabels: Record<1 | 2 | 3, string>;
  milestones: {
    monthRange: string;
    target: string;
    hoursPerWeek: string;
    goals: string[];
  }[];
  steps: SdRoadmapStep[];
  skipTitle: string;
  skipSubtitle: string;
  skipList: SdSkipItem[];
}

export const LEARNHUB_HLD_ROADMAP: SdRoadmapConfig = {
  id: 'hld',
  trackId: 'learnhub_hld',
  title: 'AlgorithmXlr8 (Learnhub) HLD Roadmap — Do First',
  subtitle: 'Step-by-step High-Level Design track built around your completed Steps 1–2 & half-done Alex Xu Vol 1',
  badgeText: 'Do First • HLD',
  trackUrl: 'https://learnhub-devcourses.vercel.app/',
  trackButtonLabel: 'Open Learnhub SDE Track',
  sourceNote:
    'Separate HLD roadmap alongside your untouched original 9-step roadmap. All primary links point to Learnhub / AlgorithmXlr8.',
  scopeStat: '9 Focused Steps',
  totalHoursLabel: 'Primary SDE Pillar (HLD first → then LLD)',
  phaseFilterLabels: {
    1: 'Phase 1: Foundations & DBs (1–4)',
    2: 'Phase 2: Distributed & Async (5–6)',
    3: 'Phase 3: Patterns, Practice & Drills (7–9)',
  },
  milestones: [
    {
      monthRange: 'Months 1–3 (Phase 1)',
      target: 'Finish Alex Xu Vol 1 & Database Scaling',
      hoursPerWeek: '9 hrs/week',
      goals: [
        'Steps 01–02 already done (Hello Interview + System Design Primer) — do not restart basics',
        'Finish the remaining half of Alex Xu Vol 1, cross-checking matching walkthroughs on Learnhub HLD Problems',
        'Deepen SQL/NoSQL indexing, read/write scaling, partitioning & transactions (skip 437-lesson SQL syntax DBMS course)',
      ],
    },
    {
      monthRange: 'Months 4–5 (Phase 2)',
      target: 'Distributed Systems + Alex Xu Vol 2 (Core Chapters)',
      hoursPerWeek: '11 hrs/week',
      goals: [
        'Read DDIA Ch 5, 6, 7 & 9 paired with Learnhub core distributed systems (txns, failover, HA/DR, consensus)',
        'Read Alex Xu Vol 2 core chapters (Proximity, Nearby Friends, Message Queue, Metrics, Hotel Reservation, S3, Leaderboard, Payment, Digital Wallet)',
        'Fill the only Vol 2 API gap on Learnhub: pagination/filtering & idempotency keys (skip overlapping Kafka/Messaging lessons)',
      ],
    },
    {
      monthRange: 'Months 5–6 (Phase 3)',
      target: '20 Reusable Patterns & 10 Timed HLDs',
      hoursPerWeek: '11 hrs/week',
      goals: [
        'Complete all 20 concise System Design Patterns (Hot Keys, Fanout, Leader Election, Traffic Spikes, Unique IDs)',
        'Practice 10 non-duplicated classic HLDs under a 45-min timer, speaking out loud and logging each in your Practice Log',
        'Drill the 5 highest-ROI HLD failure scenarios before switching to the LLD Roadmap',
      ],
    },
  ],
  steps: [
    {
      id: 'hld-step-01',
      stepNumber: 1,
      phaseNumber: 1,
      phaseLabel: 'Phase 1: Foundations, Finish Vol 1 & DB Scaling (Months 1–3)',
      timing: 'Month 1 • Done',
      changeType: 'keep',
      changeLabel: 'Keep as-is',
      orderAdvice: 'Already completed. Keep the 45-min structure (requirements → estimates → APIs → HLD → deep dives) as your habit for every problem.',
      title: '45-Minute HLD Interview Delivery Framework',
      primaryCourseName: 'HLD · Interview Preparation',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/hld/system-design-interview-preparation/how-to-approach-hld-interviews',
      lessonScope: 'Done externally • Optional 7-lesson Learnhub lookup',
      description: 'Structured framework for steering a 45-minute design round: functional/non-functional requirements, back-of-the-envelope math, APIs, core architecture, and deep-dive trade-offs.',
      whyItMatters: 'Interviews grade clarity, structure, and trade-offs — not box-drawing memorization.',
      moduleLinks: [
        {
          label: 'Interview Prep Lookup (7)',
          url: 'https://learnhub-devcourses.vercel.app/hld/system-design-interview-preparation/how-to-approach-hld-interviews',
          tag: 'Refresher',
        },
      ],
      companionExternal: {
        title: 'Hello Interview: System Design in a Hurry',
        provider: 'Hello Interview',
        url: 'https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction',
        note: 'Already completed — keep as your primary interview structure.',
      },
      tags: ['Framework', '45-Min', 'Refresher'],
    },
    {
      id: 'hld-step-02',
      stepNumber: 2,
      phaseNumber: 1,
      phaseLabel: 'Phase 1: Foundations, Finish Vol 1 & DB Scaling (Months 1–3)',
      timing: 'Months 1–2 • Done',
      changeType: 'keep',
      changeLabel: 'Keep as-is',
      orderAdvice: 'Already completed. Only use the Learnhub links below when you want deeper written notes on a specific building block.',
      title: 'Core Building Blocks (DNS, LB, CDN, Cache, SQL/NoSQL)',
      primaryCourseName: 'HLD · Core Concepts',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/hld/core-system-design-concepts/scalability',
      lessonScope: 'Done externally • Optional written lookup',
      description: 'Foundational vocabulary: scalability, latency vs throughput, CAP theorem, DNS, CDNs, reverse proxies, L4/L7 load balancers, caching, and relational vs document storage.',
      whyItMatters: 'Lets you move directly into finishing real systems in Vol 1 without getting stuck on terminology.',
      moduleLinks: [
        {
          label: 'Core SD Concepts (12)',
          url: 'https://learnhub-devcourses.vercel.app/hld/core-system-design-concepts/scalability',
          tag: 'Refresher',
        },
        {
          label: 'Networking Fundamentals (13)',
          url: 'https://learnhub-devcourses.vercel.app/hld/networking-fundamentals/osi-model',
          tag: 'Refresher',
        },
      ],
      companionExternal: {
        title: 'The System Design Primer',
        provider: 'Donne Martin (GitHub)',
        url: 'https://github.com/donnemartin/system-design-primer',
        note: 'Already completed — keep bookmarked as a component cheatsheet.',
      },
      tags: ['Primer', 'Building Blocks', 'Refresher'],
    },
    {
      id: 'hld-step-03',
      stepNumber: 3,
      phaseNumber: 1,
      phaseLabel: 'Phase 1: Foundations, Finish Vol 1 & DB Scaling (Months 1–3)',
      timing: 'Month 2 • Half Done',
      changeType: 'keep_upgrade',
      changeLabel: 'Keep + Upgrade',
      orderAdvice: 'Finish the remaining half of Vol 1 FIRST, reading the matching Learnhub Caching, Load Balancing, Rate Limiting & Trade-offs lessons wherever a concept feels fuzzy.',
      title: 'Finish Alex Xu Vol 1 (2nd Half) + Core HLD Internals',
      primaryCourseName: 'HLD · Caching, LB, Rate Limiting & Tradeoffs',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/hld/caching/caching-fundamentals',
      lessonScope: 'Remaining Vol 1 chapters + 4 targeted HLD modules (43 lessons)',
      description: 'Close out Vol 1 (News Feed, Chat, Search Autocomplete, YouTube, Google Drive, Web Crawler) and strengthen the exact core components interviewers probe most: caching eviction/stampede, load balancing algorithms, rate limiting, and classic tradeoffs.',
      whyItMatters: 'Completing Vol 1 end-to-end plus caching/LB/rate-limiting trade-offs covers ~60% of SDE-1/SDE-2 HLD interviews.',
      moduleLinks: [
        {
          label: 'Caching Deep Dive (17)',
          url: 'https://learnhub-devcourses.vercel.app/hld/caching/caching-fundamentals',
          tag: 'Core',
        },
        {
          label: 'Load Balancing (11)',
          url: 'https://learnhub-devcourses.vercel.app/hld/load-balancing/what-are-load-balancers',
          tag: 'Core',
        },
        {
          label: 'Rate Limiting (7)',
          url: 'https://learnhub-devcourses.vercel.app/hld/rate-limiting-and-traffic-management/api-quotas-and-usage-based-limits',
          tag: 'Core',
        },
        {
          label: 'SD Tradeoffs (8)',
          url: 'https://learnhub-devcourses.vercel.app/hld/system-design-tradeoffs/vertical-vs-horizontal-scaling',
          tag: 'Interview',
        },
        {
          label: 'HLD Walkthrough: URL Shortener',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/basic-systems/design-url-shortener',
          tag: 'Problem',
        },
        {
          label: 'HLD Walkthrough: Rate Limiter',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/distributed-infrastructure/design-rate-limiter',
          tag: 'Problem',
        },
      ],
      companionExternal: {
        title: 'System Design Interview – Vol 1 (Finish 2nd Half)',
        provider: 'Alex Xu (ByteByteGo)',
        url: 'https://bytebytego.com/',
        note: 'Finish Vol 1 here — Vol 2 is integrated directly into Step 06 below.',
      },
      tags: ['Alex Xu Vol 1', 'Caching', 'Load Balancing', 'Rate Limiter'],
    },
    {
      id: 'hld-step-04',
      stepNumber: 4,
      phaseNumber: 1,
      phaseLabel: 'Phase 1: Foundations, Finish Vol 1 & DB Scaling (Months 1–3)',
      timing: 'Month 3 • DB Depth',
      changeType: 'upgrade',
      changeLabel: 'Upgraded',
      orderAdvice: 'Study read/write scaling, B-Tree/compound indexing, query plans, and isolation levels. Skip the 437-lesson SQL syntax DBMS course — use this targeted set instead.',
      title: 'Database Scaling, Indexing, Storage Engines & Transactions',
      primaryCourseName: 'HLD DB Modules + Database Design',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/hld/database-read-scaling/indexing',
      lessonScope: '8 targeted modules • 47 lessons',
      description: 'Master database bottlenecks before tackling harder HLDs: read replicas, sharding/partitioning, consistent hashing, B-Trees/LSM-Trees, compound indexes, execution plans, ACID & isolation levels, and CAP theorem.',
      whyItMatters: 'Almost every Amazon, Microsoft, Razorpay, and startup HLD round pivots on "Where does the DB bottleneck first and how do you shard/index it?"',
      moduleLinks: [
        {
          label: 'DB Read Scaling (7)',
          url: 'https://learnhub-devcourses.vercel.app/hld/database-read-scaling/indexing',
          tag: 'Core',
        },
        {
          label: 'DB Write Scaling (7)',
          url: 'https://learnhub-devcourses.vercel.app/hld/database-write-scaling/vertical-partitioning',
          tag: 'Core',
        },
        {
          label: 'Indexing & Storage Engines (4)',
          url: 'https://learnhub-devcourses.vercel.app/hld/indexing-and-storage-engines/bloom-filters',
          tag: 'Deep Dive',
        },
        {
          label: 'Database Indexing (14)',
          url: 'https://learnhub-devcourses.vercel.app/database-design/database-indexing/what-is-indexing',
          tag: 'Core',
        },
        {
          label: 'Query Optimization (3)',
          url: 'https://learnhub-devcourses.vercel.app/database-design/query-optimization/query-execution-plan',
          tag: 'Interview',
        },
        {
          label: 'Transactions & Concurrency (6)',
          url: 'https://learnhub-devcourses.vercel.app/database-design/transactions-concurrency/acid-properties',
          tag: 'Core',
        },
        {
          label: 'DB Scaling (3)',
          url: 'https://learnhub-devcourses.vercel.app/database-design/database-scaling/database-replication',
          tag: 'Core',
        },
        {
          label: 'Distributed DB / CAP (2)',
          url: 'https://learnhub-devcourses.vercel.app/database-design/distributed-database-concepts/cap-theorem',
          tag: 'Interview',
        },
      ],
      companionExternal: {
        title: 'Use The Index, Luke! – SQL Indexing Explained',
        provider: 'Markus Winand',
        url: 'https://use-the-index-luke.com/',
        note: 'Keep as your hands-on visual guide for B-Trees and compound index order.',
      },
      tags: ['Sharding', 'Indexing', 'Transactions', 'LSM/B-Tree'],
    },
    {
      id: 'hld-step-05',
      stepNumber: 5,
      phaseNumber: 2,
      phaseLabel: 'Phase 2: Distributed Systems & Alex Xu Vol 2 (Months 4–5)',
      timing: 'Month 4 • Distributed Core',
      changeType: 'keep_upgrade',
      changeLabel: 'Keep + Upgrade',
      orderAdvice: 'Read DDIA Ch 5, 6, 7 & 9 alongside these 27 concise Learnhub lessons. Dropped Data Structures for Scale (Geohash/Quadtree) since Alex Xu Vol 2 Ch 1–3 covers them thoroughly.',
      title: 'Distributed Systems, Consistency & Failure Handling',
      primaryCourseName: 'HLD · Distributed Systems Core',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/hld/distributed-systems-fundamentals/what-is-a-distributed-system',
      lessonScope: '6 targeted modules • 27 lessons + DDIA Ch 5, 6, 7, 9',
      description: 'Heart of SDE-2 HLD interviews: heartbeats & failover, active-active vs active-passive DR, 2PC & Saga distributed transactions, Raft/consensus basics, and clock skew & ordering.',
      whyItMatters: 'Every senior interviewer asks what happens when a node crashes mid-write, a replica lags, or a network partition hits.',
      moduleLinks: [
        {
          label: 'Distributed Fundamentals (3)',
          url: 'https://learnhub-devcourses.vercel.app/hld/distributed-systems-fundamentals/what-is-a-distributed-system',
          tag: 'Core',
        },
        {
          label: 'Failure Handling (4)',
          url: 'https://learnhub-devcourses.vercel.app/hld/failure-handling/heartbeats',
          tag: 'Core',
        },
        {
          label: 'HA & Disaster Recovery (8)',
          url: 'https://learnhub-devcourses.vercel.app/hld/high-availability-and-disaster-recovery/active-active-vs-active-passive',
          tag: 'Core',
        },
        {
          label: 'Distributed Transactions (4)',
          url: 'https://learnhub-devcourses.vercel.app/hld/distributed-transactions/two-phase-commit-2pc',
          tag: 'Interview',
        },
        {
          label: 'Coordination & Consensus (6)',
          url: 'https://learnhub-devcourses.vercel.app/hld/coordination-and-consensus/consensus-algorithms-overview',
          tag: 'Deep Dive',
        },
        {
          label: 'Time & Ordering (2)',
          url: 'https://learnhub-devcourses.vercel.app/hld/time-and-ordering/clock-skew',
          tag: 'Interview',
        },
      ],
      companionExternal: {
        title: 'Designing Data-Intensive Applications (DDIA)',
        provider: 'Martin Kleppmann (O’Reilly)',
        url: 'https://dataintensive.net/',
        note: 'Focus strictly on Chapters 5 (Replication), 6 (Partitioning), 7 (Transactions), and 9 (Consensus).',
      },
      tags: ['DDIA', 'Consensus', '2PC/Saga', 'Failover'],
    },
    {
      id: 'hld-step-06',
      stepNumber: 6,
      phaseNumber: 2,
      phaseLabel: 'Phase 2: Distributed Systems & Alex Xu Vol 2 (Months 4–5)',
      timing: 'Month 5 • Vol 2 + API Gaps',
      changeType: 'keep_upgrade',
      changeLabel: 'Keep + Upgrade',
      orderAdvice: 'Read Alex Xu Vol 2 core 9 chapters (Proximity, Nearby Friends, Message Queue, Metrics, Hotel Reservation, S3, Leaderboard, Payment, Digital Wallet). Skim/skip Ch 3 (Maps), Ch 6 (Ad Click), Ch 8 (Email) & Ch 13 (Stock Exchange) unless relevant. Paired ONLY with the 17 API gap lessons below — overlapping Messaging/Kafka/Search lessons were pruned!',
      title: 'Alex Xu Vol 2 (Core 9 Chapters) + API Design Gaps',
      primaryCourseName: 'API Design (Pagination & Idempotency Only)',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/api-design/advanced-api-concepts/idempotency',
      lessonScope: 'Vol 2 Core 9 Chapters + 2 API modules (17 lessons)',
      description: 'Covers modern distributed case studies directly through Vol 2 (spatial indexing, pub/sub location updates, Kafka-style message queue, metrics/alerting, booking locks, S3 object storage, leaderboards, payments & wallets), plus Learnhub’s cursor pagination & idempotency API gaps.',
      whyItMatters: 'Eliminates double-studying Kafka/S3/Payments across both Vol 2 and Learnhub, giving you deep real-world architecture mastery in far less time.',
      moduleLinks: [
        {
          label: 'Pagination & Filtering (7)',
          url: 'https://learnhub-devcourses.vercel.app/api-design/pagination-filtering/offset-pagination',
          tag: 'Core',
        },
        {
          label: 'Idempotency & Advanced API (10)',
          url: 'https://learnhub-devcourses.vercel.app/api-design/advanced-api-concepts/idempotency',
          tag: 'Interview',
        },
        {
          label: 'Bonus: Real-Time Presence (8)',
          url: 'https://learnhub-devcourses.vercel.app/hld/real-time-systems/presence-online-status-and-typing-indicators',
          tag: 'Optional',
        },
      ],
      companionExternal: {
        title: 'System Design Interview – An Insider’s Guide (Vol 2)',
        provider: 'Alex Xu & Sahn Lam (ByteByteGo)',
        url: 'https://bytebytego.com/',
        note: 'Core 9 chapters: Ch 1, 2, 4, 5, 7, 9, 10, 11, 12. Defer Ch 3 (Maps), 6 (Ad Click), 8 (Email) & 13 (Stock Exchange).',
      },
      tags: ['Alex Xu Vol 2', 'Payments', 'Queues', 'Idempotency', 'Pagination'],
    },
    {
      id: 'hld-step-07',
      stepNumber: 7,
      phaseNumber: 3,
      phaseLabel: 'Phase 3: Patterns, Timed Practice & Scenarios (Months 5–6)',
      timing: 'Month 5 • Fastest Win',
      changeType: 'new',
      changeLabel: 'New Addition',
      orderAdvice: 'Read ALL 20 lessons in 2–3 sessions before doing timed mock HLDs. Treat these like DSA patterns — recognize the bottleneck pattern, then assemble the design.',
      title: 'The 20 Reusable System Design Patterns',
      primaryCourseName: 'System Design Patterns (Complete)',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/interview-patterns/system-design-patterns/high-read-traffic',
      lessonScope: 'All 20 lessons — highest ROI course on Learnhub',
      description: 'Reusable architectural playbooks: High Read/Write Traffic, Hot Keys, Traffic Spikes, Fanout, Distributed Counting, Leader Election, Multi-Tenancy, Multi-Region, Deduplication, Large Files, Unique IDs, Recommendations, and Failure Detection.',
      whyItMatters: 'Stops you from memorizing 50 systems. With these 20 building blocks, you can solve unfamiliar prompts (e.g. "Design Ticketmaster for IPL") live in interviews.',
      moduleLinks: [
        {
          label: 'Start All 20 Patterns',
          url: 'https://learnhub-devcourses.vercel.app/interview-patterns/system-design-patterns/high-read-traffic',
          tag: 'Interview',
        },
      ],
      tags: ['20 Patterns', 'Hot Keys', 'Fanout', 'Traffic Spikes'],
    },
    {
      id: 'hld-step-08',
      stepNumber: 8,
      phaseNumber: 3,
      phaseLabel: 'Phase 3: Patterns, Timed Practice & Scenarios (Months 5–6)',
      timing: 'Months 5–6 • 10 Timed',
      changeType: 'upgrade',
      changeLabel: 'Upgraded',
      orderAdvice: 'Draw on paper FIRST under a 45-min timer + speak out loud, THEN compare with Learnhub’s walkthrough. Payment, S3, Leaderboard & Wallet were removed here since Alex Xu Vol 2 already covers them — log every completed rep in your Practice Log!',
      title: 'Practice 10 Non-Vol-2 HLD Problems (45-Min Timed, Out Loud)',
      primaryCourseName: 'HLD Problems (55 available — Core 10 timed)',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/hld-problems',
      lessonScope: '10 active timed whiteboards (no duplication with Vol 2)',
      description: 'High-frequency FAANG & startup prompts complementing Vol 1 & Vol 2: WhatsApp, News Feed, YouTube, Uber, Search Autocomplete, Movie Booking, KV Store, Distributed Cache, Top K, and Job Scheduler.',
      whyItMatters: 'Reading Vol 1 & Vol 2 builds knowledge; 10 timed spoken reps turn it into fluent interview delivery.',
      moduleLinks: [
        {
          label: 'WhatsApp / Chat',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/real-time-communication/design-whatsapp',
          tag: 'Problem',
        },
        {
          label: 'News Feed',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/social-media-systems/design-facebook-news-feed',
          tag: 'Problem',
        },
        {
          label: 'YouTube',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/media-streaming-delivery/design-youtube',
          tag: 'Problem',
        },
        {
          label: 'Uber',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/location-based-services/design-uber',
          tag: 'Problem',
        },
        {
          label: 'Search Autocomplete',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/search-aggregation-systems/design-search-autocomplete',
          tag: 'Problem',
        },
        {
          label: 'Movie Booking',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/e-commerce-marketplace/design-movie-booking-system',
          tag: 'Problem',
        },
        {
          label: 'KV Store',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/distributed-infrastructure/design-key-value-store',
          tag: 'Problem',
        },
        {
          label: 'Distributed Cache',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/distributed-infrastructure/design-distributed-cache',
          tag: 'Problem',
        },
        {
          label: 'Top K',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/counting-ranking-systems/design-top-k',
          tag: 'Problem',
        },
        {
          label: 'Job Scheduler',
          url: 'https://learnhub-devcourses.vercel.app/hld-problems/asynchronous-systems/design-job-scheduler',
          tag: 'Problem',
        },
      ],
      companionExternal: {
        title: 'Distributed Systems Video Series',
        provider: 'Gaurav Sen (YouTube)',
        url: 'https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX',
        note: 'Great visual supplement for Consistent Hashing, Bloom Filters & Queues.',
      },
      tags: ['10 Timed', 'Out Loud', 'FAANG Prompts'],
    },
    {
      id: 'hld-step-09',
      stepNumber: 9,
      phaseNumber: 3,
      phaseLabel: 'Phase 3: Patterns, Timed Practice & Scenarios (Months 5–6)',
      timing: 'Month 6+ • Pre-Mock Revision',
      changeType: 'new',
      changeLabel: 'New Addition',
      orderAdvice: 'Use these 5 highest-ROI failure groups + TCP/Networking drills for rapid pre-mock prep (not cover-to-cover reading!). After checking this step off, switch directly to the LLD Roadmap tab.',
      title: 'HLD "What If..." Failure Scenarios & Network Drills',
      primaryCourseName: 'System Design Scenarios (Core 5) + CN',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/high-level-design-storage/what-if-database-connection-pool-exhausts',
      lessonScope: '5 core HLD Scenario groups + 2 focused CN modules',
      description: 'Curveball failure debugging: DB connection pool exhaustion, API timeouts, scaling bottlenecks, queue backlog spikes, and region outages — plus concise TCP & networking-for-SD refreshers.',
      whyItMatters: 'Separates memorized diagrams from true production SDE-2 thinking when interviewers try to break your design.',
      moduleLinks: [
        {
          label: 'HLD Storage Failures (26)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/high-level-design-storage/what-if-database-connection-pool-exhausts',
          tag: 'Interview',
        },
        {
          label: 'HLD API Failures (9)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/high-level-design-api/what-if-one-api-starts-timing-out',
          tag: 'Interview',
        },
        {
          label: 'HLD Scalability (23)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/high-level-design-scalability/what-if-ai-inference-latency-increases',
          tag: 'Interview',
        },
        {
          label: 'HLD Messaging (8)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/high-level-design-messaging/what-if-queue-backlog-increases-continuously',
          tag: 'Interview',
        },
        {
          label: 'HLD Reliability (18)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/high-level-design-reliability/what-if-one-region-completely-fails',
          tag: 'Interview',
        },
        {
          label: 'CN: Networking for SD (9)',
          url: 'https://learnhub-devcourses.vercel.app/cn/networking-for-system-design/cdn',
          tag: 'Refresher',
        },
        {
          label: 'CN: TCP Deep Dive (7)',
          url: 'https://learnhub-devcourses.vercel.app/cn/tcp-deep-dive/three-way-handshake',
          tag: 'Refresher',
        },
      ],
      tags: ['Scenarios', 'Failure Drills', 'Pre-Mock', 'Networking'],
    },
  ],
  skipTitle: 'What to Skip / Defer in HLD (Protect Time for DSA & LLD)',
  skipSubtitle: 'Do not read all 2,273 SDE System Design lessons linearly — defer these.',
  skipList: [
    {
      title: 'Full SQL / DBMS Course (437 lessons)',
      url: 'https://learnhub-devcourses.vercel.app/dbms',
      size: '25 modules • 437 lessons',
      verdict: 'Skip',
      reason: 'Huge overlap with Step 04. Only open if practicing SQL window functions or query tuning for a specific interview.',
    },
    {
      title: 'Kafka A to Z (271 lessons)',
      url: 'https://learnhub-devcourses.vercel.app/kafka',
      size: '29 modules • 271 lessons',
      verdict: 'Skip',
      reason: 'Mostly Java/Spring Boot Kafka config & Connect/Streams. Step 06’s 15-lesson Kafka-for-SD module is plenty for HLD interviews.',
    },
    {
      title: 'Microservices Complete One (95 lessons)',
      url: 'https://learnhub-devcourses.vercel.app/microservices',
      size: '16 modules • 95 lessons',
      verdict: 'Defer',
      reason: 'Overlaps heavily with HLD Steps 05–06. Only peek at Resilience Patterns / Saga if you want extra depth.',
    },
    {
      title: 'Frontend System Design (258 lessons)',
      url: 'https://learnhub-devcourses.vercel.app/frontend-system-design',
      size: '14 modules • 258 lessons',
      verdict: 'Skip',
      reason: 'Skip completely unless you start interviewing specifically for Frontend / Staff UI roles.',
    },
    {
      title: 'HLD Big Data, DDD & Multi-Tenancy',
      url: 'https://learnhub-devcourses.vercel.app/hld/big-data-processing',
      size: '~31 lessons in HLD',
      verdict: 'Post-Offer',
      reason: 'Low ROI for SDE-1/SDE-2 HLD rounds — skip until you finish the 15 core timed problems.',
    },
    {
      title: 'HLD Messaging, Comm Patterns & Search (Covered by Vol 2)',
      url: 'https://learnhub-devcourses.vercel.app/hld/messaging-systems/kafka-for-system-design',
      size: '3 modules • 35 lessons',
      verdict: 'Skip',
      reason: 'Removed from Step 06 because Alex Xu Vol 2 already covers message queues, pub/sub & real-time updates deeply (plus HLD Geohash/Quadtree in Ch 1–3).',
    },
    {
      title: 'Data Structures for Scale (7 lessons)',
      url: 'https://learnhub-devcourses.vercel.app/hld/data-structures-for-scale/geohash',
      size: '7 lessons in HLD',
      verdict: 'Skip',
      reason: 'Geohash, Quadtree & spatial indexing are thoroughly covered in Alex Xu Vol 2 Chapters 1–3.',
    },
    {
      title: 'Vol 2 Niche Chapters (Maps, Ad Click, Email, Stock Exchange)',
      url: 'https://bytebytego.com/',
      size: 'Vol 2 Ch 3, 6, 8 & 13',
      verdict: 'Defer',
      reason: 'Lower ROI for general SDE-2 loops compared to Vol 2’s core 9 chapters (1, 2, 4, 5, 7, 9, 10, 11, 12). Skim only if targeting maps, ads, or trading firms.',
    },
    {
      title: 'Remaining HLD Problems (45 extras)',
      url: 'https://learnhub-devcourses.vercel.app/hld-problems',
      size: '45 extra case studies',
      verdict: 'Cherry-Pick Only',
      reason: 'Don’t read all 55 passively. Only open extras that match a company you’re interviewing with (Vol 1 + Vol 2 + Core 10 covers the landscape).',
    },
  ],
};

export const LEARNHUB_LLD_ROADMAP: SdRoadmapConfig = {
  id: 'lld',
  trackId: 'learnhub_lld',
  title: 'AlgorithmXlr8 (Learnhub) LLD Roadmap — Do After HLD',
  subtitle: 'Python Machine Coding path combining Learnhub theory + ashishps1/awesome-low-level-design (37 Python solutions)',
  badgeText: 'Do After HLD • LLD',
  trackUrl: 'https://learnhub-devcourses.vercel.app/lld',
  trackButtonLabel: 'Open Learnhub LLD Course',
  sourceNote:
    'Separate LLD roadmap pairing Learnhub theory/patterns/concurrency with ashishps1/awesome-low-level-design (28.6k★, 37 Python solutions — worth using!).',
  scopeStat: '6 Focused Steps',
  totalHoursLabel: 'Starts After HLD (Months 6–8 • 10+ Python Machine Coding Reps)',
  phaseFilterLabels: {
    1: 'Phase 1: OOP, SOLID & Patterns (1–2)',
    2: 'Phase 2: Concurrency & Approach (3–4)',
    3: 'Phase 3: Python Coding & Drills (5–6)',
  },
  milestones: [
    {
      monthRange: 'Weeks 1–2 (Phase 1)',
      target: 'SOLID, Class Relationships & Big 8 Patterns in Python',
      hoursPerWeek: '12 hrs/week',
      goals: [
        'Master Association/Aggregation/Composition, SOLID principles, and clean class diagrams',
        'Implement the Interview Big 8 patterns in Python (Strategy, Factory, Abstract Factory, Builder, Singleton, Observer, Decorator, State)',
      ],
    },
    {
      monthRange: 'Week 3 (Phase 2)',
      target: 'Thread Safety & 90-Min Machine Coding Framework',
      hoursPerWeek: '12 hrs/week',
      goals: [
        'Learn locks, mutexes, deadlocks, coarse vs fine-grained locking & Python threading/concurrency limits (GIL)',
        'Internalize the LLD interview template (clarify → entities → interfaces → patterns → code → concurrency → tests)',
      ],
    },
    {
      monthRange: 'Weeks 4–8 (Phase 3)',
      target: '10 Timed Python Machine Coding Problems + Scenarios',
      hoursPerWeek: '12 hrs/week',
      goals: [
        'Code 10 core problems from scratch under a 90-minute timer in Python with clean unit tests (5 Tier-1 + 5 Tier-2)',
        'Compare your code against Learnhub lld-problems AND ashishps1/awesome-low-level-design/solutions/python/',
        'Drill LLD "What If..." failure/concurrency/pattern scenarios before Flipkart/Swiggy/Uber/CRED rounds',
      ],
    },
  ],
  steps: [
    {
      id: 'lld-step-01',
      stepNumber: 1,
      phaseNumber: 1,
      phaseLabel: 'Phase 1: OOP, SOLID & Core Design Patterns (Weeks 1–2)',
      timing: 'Week 1 • Start After HLD',
      changeType: 'upgrade',
      changeLabel: 'Upgraded',
      orderAdvice: 'Skim OOP Fundamentals fast if you already write OOP Python daily. Slow down on Class Relationships, SOLID Principles, and Class/Sequence Diagrams.',
      title: 'OOP, Class Relationships, SOLID & UML Foundations',
      primaryCourseName: 'LLD · Modules 1–6',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/lld/solid-principles/single-responsibility-principle-srp',
      lessonScope: '5 core modules • 41 lessons (+ optional 19 OOP basics skim)',
      description: 'LLD mindset, Association vs Aggregation vs Composition vs Dependency, DRY/YAGNI/KISS, all 5 SOLID principles, and practical UML class/sequence diagrams for interviews.',
      whyItMatters: 'Machine coding graders immediately penalize god-classes, rigid inheritance chains, and violated Open/Closed or Dependency Inversion principles.',
      moduleLinks: [
        {
          label: 'LLD Introduction (7)',
          url: 'https://learnhub-devcourses.vercel.app/lld/lld-introduction/what-is-low-level-design-lld',
          tag: 'Core',
        },
        {
          label: 'Class Relationships (6)',
          url: 'https://learnhub-devcourses.vercel.app/lld/class-relationships/association',
          tag: 'Core',
        },
        {
          label: 'Design Principles (10)',
          url: 'https://learnhub-devcourses.vercel.app/lld/design-principles/dry-don-t-repeat-yourself',
          tag: 'Core',
        },
        {
          label: 'SOLID Principles (9)',
          url: 'https://learnhub-devcourses.vercel.app/lld/solid-principles/single-responsibility-principle-srp',
          tag: 'Interview',
        },
        {
          label: 'UML Diagrams (9)',
          url: 'https://learnhub-devcourses.vercel.app/lld/uml-diagrams/uml-overview',
          tag: 'Core',
        },
        {
          label: 'OOP Fundamentals Skim (19)',
          url: 'https://learnhub-devcourses.vercel.app/lld/oop-fundamentals/classes',
          tag: 'Refresher',
        },
      ],
      companionExternal: {
        title: 'awesome-low-level-design · OOP & Class Diagrams',
        provider: 'ashishps1 (GitHub · 28.6k★)',
        url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/class-diagrams',
        note: 'Verdict: WORTH IT! Great reference diagrams to sanity-check your class layouts.',
      },
      tags: ['SOLID', 'UML', 'Composition', 'OOP'],
    },
    {
      id: 'lld-step-02',
      stepNumber: 2,
      phaseNumber: 1,
      phaseLabel: 'Phase 1: OOP, SOLID & Core Design Patterns (Weeks 1–2)',
      timing: 'Week 2 • Big 8 First',
      changeType: 'keep_upgrade',
      changeLabel: 'Keep + Upgrade',
      orderAdvice: 'Focus FIRST on the Interview Big 8: Strategy, Factory, Abstract Factory, Builder, Singleton, Observer, Decorator, State. Code a 20-line Python snippet for each!',
      title: 'GoF Design Patterns, Extensibility & Clean Code',
      primaryCourseName: 'LLD · Design Patterns & Clean Code',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/lld/behavioral-design-patterns/strategy',
      lessonScope: '6 targeted modules • 42 lessons',
      description: 'Creational, Structural, and Behavioral patterns plus practical dependency injection, plugin extensibility, and clean naming/modularity for timed machine coding.',
      whyItMatters: 'Cleanly using Strategy (pricing/routing), State (vending machine/elevator), Observer (pub-sub/alerts), and Factory wins bonus marks in every LLD rubric.',
      moduleLinks: [
        {
          label: 'Patterns Intro (5)',
          url: 'https://learnhub-devcourses.vercel.app/lld/design-patterns-introduction/what-are-design-patterns',
          tag: 'Core',
        },
        {
          label: 'Creational Patterns (7)',
          url: 'https://learnhub-devcourses.vercel.app/lld/creational-design-patterns/singleton',
          tag: 'Interview',
        },
        {
          label: 'Structural Patterns (7)',
          url: 'https://learnhub-devcourses.vercel.app/lld/structural-design-patterns/adapter',
          tag: 'Interview',
        },
        {
          label: 'Behavioral Patterns (10)',
          url: 'https://learnhub-devcourses.vercel.app/lld/behavioral-design-patterns/strategy',
          tag: 'Interview',
        },
        {
          label: 'DI & Extensibility (6)',
          url: 'https://learnhub-devcourses.vercel.app/lld/dependency-management-extensibility/dependency-injection-di',
          tag: 'Core',
        },
        {
          label: 'Clean Code for LLD (7)',
          url: 'https://learnhub-devcourses.vercel.app/lld/clean-code-for-lld/naming-conventions',
          tag: 'Core',
        },
      ],
      extraLinksLabel: 'External References (Worth Keeping)',
      extraLinks: [
        {
          label: 'Refactoring.Guru Patterns',
          url: 'https://refactoring.guru/design-patterns',
          tag: 'Python',
        },
        {
          label: 'awesome-lld design-patterns/',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/design-patterns',
          tag: 'Python',
        },
      ],
      tags: ['Strategy', 'Observer', 'State', 'Factory', 'DI'],
    },
    {
      id: 'lld-step-03',
      stepNumber: 3,
      phaseNumber: 2,
      phaseLabel: 'Phase 2: Thread Safety & Interview Approach (Week 3)',
      timing: 'Week 3 • High ROI',
      changeType: 'new',
      changeLabel: 'New Addition',
      orderAdvice: 'Do LLD Thread Safety + Python Concurrency + Locking Strategies FIRST. Skip Java/C++/C#/Go concurrency modules in Learnhub!',
      title: 'Concurrency, Locking & Thread Safety (Python Focus)',
      primaryCourseName: 'LLD Concurrency + Concurrency Course (Python Subset)',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/lld/concurrency-thread-safety-lld-level/concurrency-vs-parallelism',
      lessonScope: '7 targeted modules • 53 lessons (skips Java/C++/Go/C#)',
      description: 'Mutexes, RLock, semaphores, deadlocks/race conditions, coarse vs fine-grained vs optimistic locking, Python threading/GIL nuances, and classic concurrent designs (thread-safe TTL cache, blocking queue).',
      whyItMatters: 'Knowing how to prevent double-booking seats in BookMyShow or race conditions in Wallet/LRU Cache separates SDE-2 offers from junior rejections.',
      moduleLinks: [
        {
          label: 'LLD Thread Safety (14)',
          url: 'https://learnhub-devcourses.vercel.app/lld/concurrency-thread-safety-lld-level/concurrency-vs-parallelism',
          tag: 'Interview',
        },
        {
          label: 'Concurrency Basics (6)',
          url: 'https://learnhub-devcourses.vercel.app/concurrency/concurrency-fundamentals/introduction-to-concurrency',
          tag: 'Core',
        },
        {
          label: 'Python Concurrency (5)',
          url: 'https://learnhub-devcourses.vercel.app/concurrency/language-specific-concurrency-python-based-concurrency/creating-threads',
          tag: 'Python',
        },
        {
          label: 'Sync Primitives (6)',
          url: 'https://learnhub-devcourses.vercel.app/concurrency/synchronization-primitives/mutex-mutual-exclusion',
          tag: 'Core',
        },
        {
          label: 'Deadlocks & Races (8)',
          url: 'https://learnhub-devcourses.vercel.app/concurrency/concurrency-challenges/deadlock',
          tag: 'Interview',
        },
        {
          label: 'Locking Strategies (6)',
          url: 'https://learnhub-devcourses.vercel.app/concurrency/locking-strategies/coarse-grained-vs-fine-grained-locking',
          tag: 'Interview',
        },
        {
          label: 'Concurrent Designs (8)',
          url: 'https://learnhub-devcourses.vercel.app/concurrency/concurrency-design-problems/design-a-thread-safe-cache-with-ttl',
          tag: 'Deep Dive',
        },
      ],
      tags: ['Locks', 'Race Conditions', 'Python GIL', 'Thread-Safe Cache'],
    },
    {
      id: 'lld-step-04',
      stepNumber: 4,
      phaseNumber: 2,
      phaseLabel: 'Phase 2: Thread Safety & Interview Approach (Week 3)',
      timing: 'Week 3 • 1 Day',
      changeType: 'new',
      changeLabel: 'New Addition',
      orderAdvice: 'Quick 1-day read right before starting timed coding reps so every solution follows a clean, testable, extensible interview structure.',
      title: 'LLD Interview Approach & Error Handling Design',
      primaryCourseName: 'LLD Approach + OOD Guide',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/lld/lld-interview-approach/how-to-approach-lld-problems',
      lessonScope: '3 concise modules • 18 lessons',
      description: 'Step-by-step playbook for gathering requirements, modeling entities/enums, separating service vs repository layers, defining clean exceptions, and leaving time for driver/unit tests.',
      whyItMatters: 'Prevents running out of time at minute 75 with half-wired classes and no working demo.',
      moduleLinks: [
        {
          label: 'LLD Interview Approach (8)',
          url: 'https://learnhub-devcourses.vercel.app/lld/lld-interview-approach/how-to-approach-lld-problems',
          tag: 'Interview',
        },
        {
          label: 'Error Handling Design (8)',
          url: 'https://learnhub-devcourses.vercel.app/lld/error-handling-reliability/exception-handling-design',
          tag: 'Core',
        },
        {
          label: 'OOD Interview Guide (2)',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/ood-interview-guide/object-oriented-design-interview',
          tag: 'Interview',
        },
      ],
      companionExternal: {
        title: 'How to Answer an LLD Interview Problem',
        provider: 'awesome-low-level-design / AlgoMaster',
        url: 'https://blog.algomaster.io/p/how-to-answer-a-lld-interview-problem',
        note: 'Great visual interview template linked right inside the awesome-low-level-design repo.',
      },
      tags: ['Interview Framework', 'Exceptions', '90-Min Timer'],
    },
    {
      id: 'lld-step-05',
      stepNumber: 5,
      phaseNumber: 3,
      phaseLabel: 'Phase 3: Timed Python Machine Coding & Scenarios (Weeks 4–8)',
      timing: 'Weeks 4–7 • 10 Problems',
      changeType: 'upgrade',
      changeLabel: 'Upgraded',
      orderAdvice: 'Code FIRST in Python under a strict 90-min timer (with unit tests / driver), THEN inspect Learnhub’s approach + awesome-low-level-design Python code. Do Tier-1 before Tier-2!',
      title: 'Core 10 Machine Coding Problems (Learnhub + Python Repo)',
      primaryCourseName: 'LLD Problems (35 total — do Core 10 first)',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/lld-problems',
      lessonScope: 'Core 10 timed Python builds (5 Tier-1 + 5 Tier-2)',
      description: 'Tier 1 (Start Here): Parking Lot, LRU Cache, Logging Framework, Vending Machine, Tic-Tac-Toe. Tier 2 (Must-Do): Elevator System, Movie Ticket Booking (locks!), Splitwise, Pub-Sub System, Digital Wallet (or Ride Sharing).',
      whyItMatters: 'These 10 cover every major LLD motif: Strategy, State, Observer, Chain of Responsibility, concurrency locks, and graph/greedy settlement. Log each in your Practice Log!',
      moduleLinks: [
        {
          label: '1. Parking Lot',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/classic-machine-coding/parking-lot',
          tag: 'Problem',
        },
        {
          label: '2. LRU Cache',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/classic-machine-coding/lru-cache',
          tag: 'Problem',
        },
        {
          label: '3. Logging Framework',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/infrastructure-design-patterns/logging-framework',
          tag: 'Problem',
        },
        {
          label: '4. Vending Machine',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/classic-machine-coding/vending-machine',
          tag: 'Problem',
        },
        {
          label: '5. Tic-Tac-Toe',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/game-design/tic-tac-toe',
          tag: 'Problem',
        },
        {
          label: '6. Elevator System',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/classic-machine-coding/elevator-system',
          tag: 'Problem',
        },
        {
          label: '7. Movie Booking',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/booking-management-systems/movie-ticket-booking-system',
          tag: 'Problem',
        },
        {
          label: '8. Splitwise',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/e-commerce-financial-systems/splitwise',
          tag: 'Problem',
        },
        {
          label: '9. Pub-Sub System',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/infrastructure-design-patterns/pub-sub-system',
          tag: 'Problem',
        },
        {
          label: '10. Digital Wallet',
          url: 'https://learnhub-devcourses.vercel.app/lld-problems/e-commerce-financial-systems/digital-wallet-system',
          tag: 'Problem',
        },
      ],
      extraLinksLabel: 'Matching Python Code (ashishps1/awesome-low-level-design — Worth It!)',
      extraLinks: [
        {
          label: 'Parking Lot (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/parkinglot',
          tag: 'Python',
        },
        {
          label: 'LRU Cache (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/lrucache',
          tag: 'Python',
        },
        {
          label: 'Logging Framework (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/loggingframework',
          tag: 'Python',
        },
        {
          label: 'Vending Machine (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/vendingmachine',
          tag: 'Python',
        },
        {
          label: 'Tic-Tac-Toe (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/tictactoe',
          tag: 'Python',
        },
        {
          label: 'Elevator (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/elevatorsystem',
          tag: 'Python',
        },
        {
          label: 'Movie Booking (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/movieticketbookingsystem',
          tag: 'Python',
        },
        {
          label: 'Splitwise (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/splitwise',
          tag: 'Python',
        },
        {
          label: 'Pub-Sub (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/pubsubsystem',
          tag: 'Python',
        },
        {
          label: 'Digital Wallet (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/digitalwalletservice',
          tag: 'Python',
        },
      ],
      companionExternal: {
        title: 'ashishps1/awesome-low-level-design (All 37 Python Solutions)',
        provider: 'GitHub • 28.6k Stars (Active)',
        url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python',
        note: 'YES — definitely worth it! Exact 1-to-1 match with Learnhub’s 35 problems, with runnable Python code + problem specs + class diagrams.',
      },
      tags: ['Python', 'Machine Coding', 'awesome-lld', '90-Min Timed'],
    },
    {
      id: 'lld-step-06',
      stepNumber: 6,
      phaseNumber: 3,
      phaseLabel: 'Phase 3: Timed Python Machine Coding & Scenarios (Weeks 4–8)',
      timing: 'Week 8 • Polish & Mocks',
      changeType: 'new',
      changeLabel: 'New Addition',
      orderAdvice: 'Skim the LLD Scenarios for concurrency, patterns & caching before interviews, and keep the 5 bonus Python problems for mock reps if targeting Flipkart/Swiggy/Uber.',
      title: 'LLD "What If..." Scenarios & 5 Bonus Python Warmups',
      primaryCourseName: 'System Design Scenarios (LLD Subset)',
      primaryUrl: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/low-level-design-concurrency/what-if-distributed-lock-is-never-released',
      lessonScope: '5 LLD Scenario modules (75 lessons) + 5 optional Python bonus problems',
      description: 'Real-world LLD curveballs: unreleased distributed locks, Redis crashes, object creation storms, failed compensating transactions, and rate-limiter bottlenecks — plus optional extra reps.',
      whyItMatters: 'Prepares you for the last 10 minutes of machine coding rounds where interviewers ask "Now extend this for X failure or Y requirement!"',
      moduleLinks: [
        {
          label: 'LLD Concurrency (21)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/low-level-design-concurrency/what-if-distributed-lock-is-never-released',
          tag: 'Interview',
        },
        {
          label: 'LLD Caching (6)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/low-level-design-caching/what-if-redis-cache-crashes-suddenly',
          tag: 'Interview',
        },
        {
          label: 'LLD Design Patterns (27)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/low-level-design-design-patterns/what-if-millions-of-objects-are-created-every-second',
          tag: 'Interview',
        },
        {
          label: 'LLD Transactions (10)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/low-level-design-transactions/what-if-compensation-transaction-also-fails',
          tag: 'Deep Dive',
        },
        {
          label: 'LLD Resilience (11)',
          url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/low-level-design-resilience/what-if-rate-limiter-itself-becomes-bottleneck',
          tag: 'Interview',
        },
      ],
      extraLinksLabel: '5 Optional Extra Python Reps (awesome-low-level-design)',
      extraLinks: [
        {
          label: 'Car Rental (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/carrentalsystem',
          tag: 'Optional',
        },
        {
          label: 'ATM (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/atm',
          tag: 'Optional',
        },
        {
          label: 'Snake & Ladder (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/snakeandladdergame',
          tag: 'Optional',
        },
        {
          label: 'Food Delivery (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/fooddeliveryservice',
          tag: 'Optional',
        },
        {
          label: 'Stack Overflow (Py)',
          url: 'https://github.com/ashishps1/awesome-low-level-design/tree/main/solutions/python/stackoverflow',
          tag: 'Optional',
        },
      ],
      tags: ['LLD Scenarios', 'Extensions', 'Mock Warmup'],
    },
  ],
  skipTitle: 'What to Skip / Defer in LLD',
  skipSubtitle: 'Stay focused on Python machine coding — skip language duplicates and excess problems.',
  skipList: [
    {
      title: 'Java / C++ / C# / Go Concurrency',
      url: 'https://learnhub-devcourses.vercel.app/concurrency',
      size: '4 modules • 22 lessons',
      verdict: 'Skip',
      reason: 'You interview in Python — skip language-specific modules for Java, C++, C#, and Go.',
    },
    {
      title: 'Remaining 20–25 LLD Problems',
      url: 'https://learnhub-devcourses.vercel.app/lld-problems',
      size: 'Extra problems',
      verdict: 'Cherry-Pick Only',
      reason: '10 solid timed Python builds with unit tests beat passively reading all 35. Pick extras only before company-specific loops.',
    },
    {
      title: 'LLD Repo Theory Links (algomaster.io)',
      url: 'https://github.com/ashishps1/awesome-low-level-design',
      size: 'External links in README',
      verdict: 'Skip',
      reason: 'Its README theory links point to AlgoMaster (separate site). Use Learnhub for theory and awesome-low-level-design strictly for problems/, class-diagrams/, and solutions/python/.',
    },
    {
      title: 'Architectural Patterns (MVC/CQRS/etc.)',
      url: 'https://learnhub-devcourses.vercel.app/lld/architectural-practical-patterns-lld-scope/mvc-pattern',
      size: '10 lessons in LLD',
      verdict: 'Defer',
      reason: 'Quick skim if curious, but lower priority than SOLID, Big 8 GoF patterns, locking, and your 10 timed builds.',
    },
    {
      title: 'LLD AI-ML Scenarios',
      url: 'https://learnhub-devcourses.vercel.app/system-design-scenarios/low-level-design-ai-ml/what-if-vector-db-latency-increases-suddenly',
      size: '7 lessons',
      verdict: 'Post-Offer',
      reason: 'Nice bonus before walking through your AI resume projects — not needed for standard SDE LLD rounds.',
    },
    {
      title: 'Sync Puzzle Problems (FooBar/H2O)',
      url: 'https://learnhub-devcourses.vercel.app/concurrency/interview-problems-synchronization-problems/print-foo-bar-alternately',
      size: '12 lessons',
      verdict: 'Defer',
      reason: 'Useful only if a company explicitly schedules a multi-threading puzzle round (less common for general Python SDE loops).',
    },
  ],
};
