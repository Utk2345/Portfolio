export type ProjectTheme = "lime" | "blue" | "peach";

export type Project = {
  id: string;
  /** Case study route: /work/<slug>. Projects without one link straight to their live or source URL. */
  slug?: string;
  title: string;
  year: string;
  category: "Product" | "Brand" | "Experiments";
  description: string;
  tags: string[];
  theme: ProjectTheme;
  /** Short status shown on the card, e.g. "Live" or "Deploying". */
  status?: string;
  liveUrl?: string;
  sourceUrl?: string;
  /** Optional card image: a path in client/public (e.g. "/projects/twelve-leaves.png") or a full URL. */
  image?: string;
  /** Optional separate image for the large "Featured work" block (falls back to `image`). */
  featuredImage?: string;
  /** "contain" shows the whole image on a light panel (good for logos); the default crops to fill. */
  imageFit?: "cover" | "contain";
  featured?: boolean;
};

export const defaultProjects: Project[] = [
  {
    id: "Hachi",
    slug: "hachi",
    title: "Hachi",
    year: "2026",
    category: "Product",
    description:
      "A Jira-style project management SaaS where every company gets its own isolated workspace: Kanban boards, sprints, custom workflows, webhooks and an audit log, built for small and mid-sized teams.",
    tags: ["Django REST", "React", "PostgreSQL RLS", "Celery", "Multi-tenant"],
    theme: "blue",
    status: "Beta",
    liveUrl: "https://pm-platform-beta.vercel.app",
    sourceUrl: "https://github.com/Utk2345/pm-platform",
    image: "/projects/hachi/landing.webp",
    featuredImage: "/projects/og-image.png", // logo in the "Featured work" block
    imageFit: "contain",
    featured: true,
  },
  {
    id: "Twelve Leaves",
    slug: "twelve-leaves",
    title: "Twelve Leaves",
    year: "2026",
    category: "Experiments",
    description:
      "A habit tracker that grows something back: check-ins earn growth points that move a plant from seed to bloom, and a missed day dents momentum without erasing it.",
    tags: ["Next.js", "Drizzle", "Better Auth", "Neon Postgres"],
    theme: "lime",
    status: "Live",
    liveUrl: "https://habit-garden-nine.vercel.app",
    sourceUrl: "https://github.com/Utk2345/Twelve-Leaves",
    image: "/projects/twelve-leaves-logo.webp", // card in the archive grid
    featuredImage: "/projects/twelve-leaves.webp", // big block under "Featured work"
  },
];

export type CaseStudySection = {
  heading: string;
  body?: string[];
  points?: { title: string; text: string }[];
};

export type CaseStudy = {
  slug: string;
  tagline: string;
  role: string;
  status: string;
  stack: string[];
  facts: { label: string; value: string }[];
  heroImage: string;
  heroImageFit?: "cover" | "contain";
  /** Screenshots shown under "A look inside"; the first one spans the full width. */
  gallery?: { src: string; alt: string; caption: string }[];
  sections: CaseStudySection[];
  next: string[];
};

export const caseStudies: Record<string, CaseStudy> = {
  hachi: {
    slug: "hachi",
    tagline: "Project management for small teams, where every company's data stays in its own workspace.",
    role: "Solo: product, design, backend, frontend, infrastructure",
    status: "Live in beta, free while in beta",
    stack: ["Django REST Framework", "PostgreSQL", "React", "TypeScript", "React Query", "Zustand", "Celery", "Redis", "Docker", "GitHub Actions"],
    facts: [
      { label: "Tests", value: "820+ backend · 290+ frontend" },
      { label: "Isolation", value: "App filter + Postgres RLS" },
      { label: "Coverage gate", value: "85% in CI" },
      { label: "Built in", value: "6 planned phases" },
    ],
    heroImage: "/projects/hachi/landing.webp",
    gallery: [
      { src: "/projects/hachi/board.webp", alt: "Hachi Kanban board with To Do, In Progress and Done columns", caption: "Kanban board with filters, swimlanes and a live \"updated\" indicator" },
      { src: "/projects/hachi/backlog.webp", alt: "Hachi backlog list with status chips and bulk selection", caption: "Backlog with drag-to-reorder and sprint planning" },
      { src: "/projects/hachi/workflow-graph.webp", alt: "Workflow editor showing statuses as a graph", caption: "Workflow editor: graph canvas" },
      { src: "/projects/hachi/workflow-matrix.webp", alt: "Workflow editor transition matrix with role restrictions", caption: "Transition matrix with per-transition roles" },
      { src: "/projects/hachi/create-issue.webp", alt: "Create issue modal with markdown editor, story points and sprint", caption: "Create issue: markdown, points, epics, sprints, attachments" },
      { src: "/projects/hachi/audit-log.webp", alt: "Audit log table with actor, action, target and client columns", caption: "Append-only audit log with filters and CSV export" },
      { src: "/projects/hachi/members.webp", alt: "Members and team access settings with roles and pending invitations", caption: "Members, roles and 7-day invitations" },
      { src: "/projects/hachi/overview.webp", alt: "Workspace overview with getting-started checklist and recent events", caption: "Workspace overview with recent audit events" },
      { src: "/projects/hachi/reports.webp", alt: "Issue aging report chart", caption: "Reports with chart and table views, CSV export by email" },
      { src: "/projects/hachi/notifications.webp", alt: "Notification preferences per event and channel", caption: "Notification preferences and email digests" },
      { src: "/projects/hachi/profile.webp", alt: "Profile and account settings with avatar upload and password change", caption: "Profile, password change and session management" },
      { src: "/projects/hachi/login.webp", alt: "Hachi sign-in screen beside a sample board", caption: "Sign in" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Small and mid-sized teams tend to find existing project tools either too heavy or too limited. Hachi aims for the middle: Kanban boards, sprints and custom workflows, without the configuration overhead.",
          "Because it is a multi-tenant SaaS, the hardest requirement is invisible to users: one company must never see another company's data, even when the application code has a bug.",
        ],
      },
      {
        heading: "Tenant isolation in two layers",
        points: [
          { title: "Application layer", text: "Every tenant table carries a workspace_id. The default query manager is tenant-filtered and raises an error when no workspace is set, so a forgotten filter fails loudly instead of leaking rows." },
          { title: "Database layer", text: "PostgreSQL row-level security is enabled on every tenant table. Requests run as a restricted database role; migrations run as a separate owner role. A test fails if a new table ships without its policy." },
          { title: "Proven per route", text: "A test sweep enumerates every API route and tries foreign ids with every method, as owner and as viewer. New routes are covered automatically. Foreign ids return 404, so the API never confirms another tenant's data exists." },
        ],
      },
      {
        heading: "Correct under concurrency",
        points: [
          { title: "Issue keys", text: "Keys like PROJ-42 come from a counter on the project row, taken under a row lock, so two parallel creates never collide and numbers are never reused." },
          { title: "Drag-and-drop ordering", text: "Backlog and board order use string ranks between neighbours (lexorank style), so a move writes one row. Columns rebalance when the gap runs out." },
          { title: "Stale edits", text: "Issue updates carry the last-read timestamp; a stale write returns 409 instead of silently overwriting a teammate's change." },
          { title: "One active sprint", text: "Enforced by a partial unique constraint plus a project lock, not just a check in the view." },
        ],
      },
      {
        heading: "Product surface",
        body: [
          "Custom workflows with an editor (graph and transition matrix), role-restricted transitions, and safe status deletion that migrates issues first. Boards with WIP limits, swimlanes, filters, optimistic moves that roll back on a server error, and keyboard dragging with screen reader announcements. Backlog and sprint planning with burndown data, comments with sanitised markdown and mentions, attachments with per-workspace quotas, a command palette, notifications and reports.",
        ],
      },
      {
        heading: "Background work",
        points: [
          { title: "Queues", text: "Celery with separate queues for webhooks, emails and reports; every task receives the workspace id and sets the tenant context itself." },
          { title: "Webhooks", text: "Signed with HMAC-SHA256 over timestamp and body, retried with backoff, and paused automatically after repeated failures, with an alert to admins." },
          { title: "SSRF protection", text: "HTTPS only, public addresses only, checked at save and again at connect time with the connection pinned to the checked address. No redirects followed." },
        ],
      },
      {
        heading: "Security and privacy",
        body: [
          "I worked through a security checklist mapped to the OWASP Top 10, the OWASP API Top 10 and India's DPDP Act, ticking items only with evidence (a test, a config line or a document).",
        ],
        points: [
          { title: "Auth", text: "Short-lived access tokens, rotating refresh tokens with reuse detection, a session list with immediate revocation, progressive lockout and a breached-password check." },
          { title: "Audit trail", text: "An append-only audit log: a database trigger rejects updates and deletes, and the app role has no delete permission." },
          { title: "Data rights", text: "Users can download a personal data archive and delete their account; deletion anonymises the user so teammates' history stays intact." },
          { title: "Pipeline", text: "CI runs dependency audits, secret scanning, Bandit and CodeQL alongside the test suite and a deployment settings check." },
        ],
      },
      {
        heading: "Decisions worth noting",
        points: [
          { title: "Shared schema over schema-per-tenant", text: "Simpler migrations and pooling; row-level security gives the database-level guarantee that separate schemas would." },
          { title: "Polling over WebSockets", text: "Boards refresh every 15 seconds with an \"updated Ns ago\" indicator. Simpler to run and good enough for team-sized boards; revisit if needed." },
          { title: "One service per state change", text: "Status changes, issue creation and project creation each go through a single service function, so the rules live in one place." },
        ],
      },
    ],
    next: [
      "Plans, usage limits and Stripe billing",
      "Monitoring, alerting and tested backups for the production deployment",
      "TOTP two-factor authentication",
      "A full accessibility pass and an external penetration test",
    ],
  },
  "twelve-leaves": {
    slug: "twelve-leaves",
    tagline: "The habit tracker that grows something back.",
    role: "Solo: product, design, full-stack build",
    status: "Live",
    stack: ["Next.js 14 (App Router)", "TypeScript", "PostgreSQL (Neon)", "Drizzle ORM", "Better Auth", "Tailwind CSS", "Vercel"],
    facts: [
      { label: "Sign in", value: "Email, GitHub, Google" },
      { label: "Logging", value: "One tap a day" },
      { label: "Growth points", value: "Only go up" },
      { label: "Status", value: "Live" },
    ],
    heroImage: "/projects/twelve-leaves.webp",
    sections: [
      {
        heading: "The problem",
        body: [
          "Habit trackers are easy to abandon. The only feedback is a checkmark and a streak number, and one missed day resets the number that mattered.",
          "Twelve Leaves is for people who have already tried a few trackers and respond better to slow, cumulative progress than to daily nudges.",
        ],
      },
      {
        heading: "The idea",
        body: [
          "Tracking stays deliberately ordinary: create a habit, check it off, keep a streak. The difference is what a check-in feeds. Every completion earns growth points, and points move a plant from seed to sprout to bloom.",
          "Points never go down, so a rough week dents momentum without erasing the record of everything before it.",
        ],
      },
      {
        heading: "Engineering",
        points: [
          { title: "Idempotent check-ins", text: "Marking a habit done twice in a day is a no-op: the API checks first, and a unique index on (habit, day) catches the race the check can miss." },
          { title: "Points awarded once", text: "Points are computed from the streak at that completion (10 base, plus 1 per streak day, capped at 20) and only when a new row is actually created." },
          { title: "Streaks as a pure function", text: "Current and longest streak are computed from completion dates in a pure function, testable without a database." },
          { title: "Scoped by session", text: "Every route reads the user from the session and scopes every query to it; no route trusts a client-supplied user id." },
          { title: "Serverless-friendly", text: "Drizzle over Prisma for faster cold starts on Vercel, and one query per page instead of one per habit." },
        ],
      },
      {
        heading: "Design",
        body: [
          "The direction is a botanical field guide, not a gamified dashboard: hairline dividers instead of shadowed cards, Fraunces for anything that grows, Public Sans for the interface, and a warm palette where gold is reserved for things that are earned.",
          "Habits are a list, not a grid. Forms expand inline rather than in modals, and the weekly target is shown as seven dots instead of a progress bar, with text labels so nothing relies on colour alone.",
        ],
      },
    ],
    next: [
      "A garden grid of unlocked plants, with silhouettes for the next ones",
      "Growth and unlock animations that respect reduced-motion settings",
      "\"Today\" reset at the visitor's local midnight",
      "A stats page with completion rates and weekly charts",
    ],
  },
};
