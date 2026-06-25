# Graph Report - .  (2026-06-09)

## Corpus Check
- Corpus is ~5,895 words - fits in a single context window. You may not need a graph.

## Summary
- 173 nodes · 153 edges · 34 communities (20 shown, 14 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.8)
- Token cost: 29,000 input · 5,700 output

## Community Hubs (Navigation)
- [[_COMMUNITY_TypeScript Config|TypeScript Config]]
- [[_COMMUNITY_App Shell & Auth Pages|App Shell & Auth Pages]]
- [[_COMMUNITY_Next.js Course Curriculum|Next.js Course Curriculum]]
- [[_COMMUNITY_Home Page Rendering|Home Page Rendering]]
- [[_COMMUNITY_Package Manifest & Scripts|Package Manifest & Scripts]]
- [[_COMMUNITY_Root Layout & Navbar|Root Layout & Navbar]]
- [[_COMMUNITY_Dev Dependencies & Tooling|Dev Dependencies & Tooling]]
- [[_COMMUNITY_Agentic Dashboard Orchestrator|Agentic Dashboard Orchestrator]]
- [[_COMMUNITY_Product Pages|Product Pages]]
- [[_COMMUNITY_ESLint & Next Config|ESLint & Next Config]]
- [[_COMMUNITY_Auth Layout|Auth Layout]]
- [[_COMMUNITY_Merchant Layout & Error|Merchant Layout & Error]]
- [[_COMMUNITY_Merchant Loading & Page|Merchant Loading & Page]]
- [[_COMMUNITY_Agent Project Rules|Agent Project Rules]]
- [[_COMMUNITY_Forgot Password Page|Forgot Password Page]]
- [[_COMMUNITY_Login Page|Login Page]]
- [[_COMMUNITY_Tailwind  PostCSS Setup|Tailwind / PostCSS Setup]]
- [[_COMMUNITY_UI Glyph Icons|UI Glyph Icons]]
- [[_COMMUNITY_Register Page|Register Page]]
- [[_COMMUNITY_Auth Layout & Template|Auth Layout & Template]]
- [[_COMMUNITY_Placeholder Data|Placeholder Data]]
- [[_COMMUNITY_pnpm Workspace|pnpm Workspace]]
- [[_COMMUNITY_Next.js & Vercel Logos|Next.js & Vercel Logos]]
- [[_COMMUNITY_Component Page (orphan)|Component Page (orphan)]]
- [[_COMMUNITY_React Dependency|React Dependency]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 17 edges
2. `Next.js 15 Tutorial - Beginner to Advanced Course` - 11 edges
3. `SiteNavbar` - 6 edges
4. `Agentic Dashboard Orchestrator Agent` - 6 edges
5. `scripts` - 5 edges
6. `LoginPage` - 4 edges
7. `Blog Page` - 4 edges
8. `NotFound()` - 3 edges
9. `ProductPage()` - 3 edges
10. `HomeLandingClient` - 3 edges

## Surprising Connections (you probably didn't know these)
- `eslintConfig` --references--> `next 16.2.7`  [INFERRED]
  eslint.config.mjs → package.json
- `nextConfig` --references--> `next 16.2.7`  [INFERRED]
  next.config.ts → package.json
- `config` --references--> `tailwindcss v4`  [INFERRED]
  postcss.config.mjs → package.json
- `Map Learning Titles To Pages Prompt` --semantically_similar_to--> `Agentic Dashboard Orchestrator Agent`  [INFERRED] [semantically similar]
  .github/prompts/map-learning-titles-to-pages.prompt.md → .github/agents/agentic-dashboard-orchestrator.agent.md
- `Vercel Platform Deployment` --conceptually_related_to--> `Authentication (Clerk Integration) & Deployment`  [INFERRED]
  README.md → Learning.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Authentication page navigation flow** — login_loginpage, register_registerpage, forgot_password_forgotpasswordpage [EXTRACTED 0.85]
- **Error boundary reload pattern (useRouter.refresh + reset in startTransition)** — app_error_error, _slug__error_error [INFERRED 0.85]
- **Blog catch-all route segment composition** — _slug__layout_layout, _slug__page_page, _slug__error_error [INFERRED 0.85]
- **Product route segment special files (page, error, loading, layout, not-found)** — product_page_productpage, product_error_error, merchant_loading_loading, merchant_layout_layout, product_not_found_notfound [INFERRED 0.85]
- **Build/lint/type toolchain configuration** — eslint_config_eslintconfig, next_config_nextconfig, tsconfig_compileroptions, postcss_config_config [INFERRED 0.75]
- **Merchant async render with simulated delay and loading fallback** — merchant_page_merchantpage, merchant_loading_loading, merchant_layout_layout [INFERRED 0.85]
- **Next.js 15 Tutorial Course Curriculum Sections** — learning_nextjs15_tutorial, learning_routing_fundamentals, learning_advanced_routing_layouts, learning_route_handlers, learning_rendering_paradigms, learning_data_fetching_mutations, learning_authentication_clerk [EXTRACTED 1.00]
- **Observable One-Click Agentic Workflow Control Surface** — agentic_dashboard_orchestrator_workflow_orchestration, agentic_dashboard_orchestrator_one_click_controls, agentic_dashboard_orchestrator_workflow_lifecycle, agentic_dashboard_orchestrator_token_monitoring [INFERRED 0.85]
- **Default Next.js starter template assets** — public_file, public_globe, public_next, public_vercel, public_window [INFERRED 0.85]
- **Generic monochrome UI glyph icons** — public_file, public_globe, public_window [INFERRED 0.75]

## Communities (34 total, 14 thin omitted)

### Community 0 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 1 - "App Shell & Auth Pages"
Cohesion: 0.20
Nodes (13): HomeLandingClient, SiteNavbar, Blog Error Boundary, Blog Layout, Blog Page, Error(), Authentication Flow, Workflow Lifecycle States (+5 more)

### Community 2 - "Next.js Course Curriculum"
Cohesion: 0.16
Nodes (13): Advanced Routing & Layouts, Authentication (Clerk Integration) & Deployment, Complex Routing Architecture, Component Composition Patterns, Data Fetching & Mutations (Server Actions), Error Handling, Navigation & UI States, Next.js 15 Tutorial - Beginner to Advanced Course (+5 more)

### Community 3 - "Home Page Rendering"
Cohesion: 0.17
Nodes (8): generateMetadata(), getFirstParamValue(), HomePageProps, display, features, mono, statusClassMap, WorkflowState

### Community 4 - "Package Manifest & Scripts"
Cohesion: 0.15
Nodes (12): dependencies, next, react, react-dom, name, private, scripts, build (+4 more)

### Community 5 - "Root Layout & Navbar"
Cohesion: 0.18
Nodes (7): geistMono, geistSans, metadata, NavGroupItem, NavLinkItem, primaryLinks, upcomingLinks

### Community 6 - "Dev Dependencies & Tooling"
Cohesion: 0.22
Nodes (9): devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+1 more)

### Community 7 - "Agentic Dashboard Orchestrator"
Cohesion: 0.32
Nodes (7): Agentic Dashboard Orchestrator Agent, One-Click Workflow Start/Stop Controls, Smallest Safe Change Constraint, Token Utilization and Execution Telemetry Monitoring, Workflow Lifecycle Model, AI Workflow Orchestration, Map Learning Titles To Pages Prompt

### Community 8 - "Product Pages"
Cohesion: 0.33
Nodes (4): NotFound(), metadata, ProductPage(), ProductCatchAllPage()

### Community 9 - "ESLint & Next Config"
Cohesion: 0.40
Nodes (3): eslintConfig, nextConfig, next 16.2.7

### Community 17 - "UI Glyph Icons"
Cohesion: 1.00
Nodes (3): Document/file icon (sheet of paper with folded corner and text lines), Globe icon (world map sphere with latitude/longitude lines), Window/browser icon (rectangle with title bar dots)

## Knowledge Gaps
- **73 isolated node(s):** `metadata`, `metadata`, `AuthLayoutProps`, `metadata`, `metadata` (+68 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Next.js 15 Tutorial - Beginner to Advanced Course` connect `Next.js Course Curriculum` to `Agentic Dashboard Orchestrator`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Dev Dependencies & Tooling` to `Package Manifest & Scripts`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **What connects `metadata`, `metadata`, `AuthLayoutProps` to the rest of the system?**
  _75 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._