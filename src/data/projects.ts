import type { FeaturedProject } from "@/types";

/**
 * Phrasebox and LogLight are published products and link to their public pages.
 * Only AI Engineering Framework and A1 Paints have public repositories.
 * Client platform work (telecommunications customer servicing, banking consent processing)
 * is described at a level that does not expose internal application names or codenames.
 */
export const featuredProjects: FeaturedProject[] = [
  {
    id: "loglight",
    name: "LogLight — Log File Viewer",
    tagline: "Free log viewer plugin for IntelliJ IDEA and other JetBrains IDEs.",
    description:
      "A JetBrains plugin, published on the JetBrains Marketplace, that makes .log files readable the moment they open. It detects 13 common formats (Spring Boot, Logback/Log4j, Python, Rails, nginx, JSON lines) with no regex setup, and helps you move from an error to its cause quickly. Runs fully offline with no account and no telemetry.",
    architecture: [
      "Automatic format detection, plus custom formats, with error and warning counts and scrollbar markers.",
      "Folded stack traces with click-through to the source line, filters by level, text, logger, or thread, and a Patterns view that groups repeating errors.",
      "Large-file table view that reads only the visible rows, tested on a 286 MB log with 1.8 million entries.",
      "Copy for AI: copies an error with its stack trace and context while masking emails, IPs, tokens, and keys.",
    ],
    technologies: ["IntelliJ Platform", "JetBrains Marketplace", "Developer Tooling"],
    screenshotLabel: "LogLight — log viewer inside the IDE",
    links: [
      { label: "JetBrains Marketplace", href: "https://plugins.jetbrains.com/plugin/36663-loglight--log-file-viewer" },
      { label: "Docs", href: "https://javageeks.github.io/loglight-support/" },
      { label: "Demo video", href: "https://youtu.be/ARADPmUerok" },
    ],
    featured: true,
  },
  {
    id: "phrasebox",
    name: "Phrasebox — Text Expander",
    tagline: "Chrome extension that turns short keywords into saved messages.",
    description:
      "A text expander published on the Chrome Web Store. Type a short keyword such as ;sig and it expands into a saved snippet in any text box, including rich editors like Gmail, LinkedIn, and chat apps. Snippets stay in the browser, and keyword matching runs locally, so nothing you type is sent to a server. Free tier plus a one-time Pro upgrade.",
    architecture: [
      "Keyword expansion that works in plain text fields and rich editors, plus a search picker (Ctrl+Shift+Space or ;;).",
      "Local-first storage with daily automatic backups and CSV import and export.",
      "Dynamic snippets with date and time variables, and in Pro, fill-in fields, drop-downs, formatted text, and folders.",
    ],
    technologies: ["Chrome Extension", "Manifest V3", "Cloudflare Workers"],
    screenshotLabel: "Phrasebox — keyword expansion in the browser",
    links: [
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/koalhbpnadmlhejeaabjfbngeegicocf" },
      { label: "Website", href: "https://meensat-site.phrasebox.workers.dev/" },
    ],
    featured: true,
  },
  {
    id: "ai-engineering-framework",
    name: "AI Engineering Framework",
    tagline: "AI-assisted engineering workflows for enterprise software delivery.",
    description:
      "An internal engineering framework built on Claude Code, Model Context Protocol, reusable skills, and a set of specialized agents. Standardizes AI-assisted workflows across incident analysis, code review, pull-request generation, test-case generation, release preparation, developer onboarding, feature-flag auditing, status reporting, and API traceability.",
    architecture: [
      "Claude Code integrated with source-control and issue-tracking systems via Model Context Protocol.",
      "Structured engineering knowledge organized around business workflows for onboarding and knowledge sharing.",
      "Specialized agents targeting distinct stages of the software development lifecycle.",
    ],
    technologies: ["Claude Code", "MCP", "Prompt Engineering"],
    screenshotLabel: "AI Engineering Framework — agent architecture",
    links: [
      { label: "View on GitHub", href: "https://github.com/javageeks" },
    ],
    featured: true,
  },
  {
    id: "enterprise-approval-platform",
    name: "Enterprise Approval Platform",
    tagline: "Centralized approvals platform for a Fortune 100 telecommunications client.",
    description:
      "A centralized approvals platform used by multiple enterprise applications across the client's customer-servicing estate for discount, payment, pricing-exception, offer, and terms-and-conditions approvals. Assumed full technical ownership after a complete engineering team transition with no legacy engineering support, and led ongoing development, production support, enhancements, and delivery with a newly formed team.",
    architecture: [
      "Approval workflow layer integrating with multiple upstream enterprise applications.",
      "Java and Spring Boot microservices exposing REST APIs to consuming systems.",
      "Cloud deployment with centralized logging and metrics for production operations.",
    ],
    technologies: ["Java", "Spring Boot", "REST APIs", "Cloud", "Observability"],
    screenshotLabel: "Enterprise approval workflow — high-level overview",
    links: [],
    featured: true,
  },
  {
    id: "consent-platform",
    name: "Consent Platform",
    tagline: "Customer consent rationalization and marketing compliance for a global bank.",
    description:
      "Backend platform responsible for customer consent rationalization and marketing compliance at a leading global financial institution. Led the engineering team of four consultants delivering Spring Boot microservices, event-driven integrations on Kafka, and MongoDB persistence services, deployed on an enterprise cloud platform. Established the project from inception, including project structure, engineering standards, and delivery processes.",
    architecture: [
      "Event-driven consent processing built on Spring Boot microservices and Kafka.",
      "MongoDB persistence for consent state.",
      "REST APIs integrating consent services with upstream marketing and compliance systems, deployed on enterprise cloud infrastructure.",
    ],
    technologies: ["Java", "Spring Boot", "Kafka", "MongoDB", "Enterprise Cloud", "REST APIs"],
    screenshotLabel: "Consent platform — event-driven processing pipeline",
    links: [],
    featured: true,
  },
  {
    id: "a1-paints",
    name: "A1 Paints",
    tagline: "Business management platform for a paint retail business.",
    description:
      "End-to-end business management solution designed and developed for a paint retail business, supporting inventory management, customer transactions, reporting, and daily business operations. Successfully deployed for a real business user and currently in active production, with plans to evolve into a SaaS product.",
    architecture: [
      "Inventory, transactions, and reporting modules organized around a single business domain.",
      "Deployed to a real business user, currently in active production use.",
      "Designed to evolve into a multi-tenant SaaS offering over time.",
    ],
    technologies: ["Java", "Spring Boot", "REST APIs"],
    screenshotLabel: "A1 Paints — inventory & transactions dashboard",
    links: [
      { label: "View on GitHub", href: "https://github.com/javageeks" },
    ],
    featured: true,
  },
];
