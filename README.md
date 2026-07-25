# Claude Skills — Hassaan's Complete Collection

Every skill lives directly at the root of this repo — one folder per
skill (plus a few standalone `.md` skill files). No nesting.

## Install everything with one command

Paste this and every skill lands in your laptop's Claude skills folder
(`~/.claude/skills`). Start a new Claude Code session afterwards and all
of them are available.

**Windows (PowerShell):**

```powershell
git clone https://github.com/Hassaan146/claude-skills.git; New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\skills" | Out-Null; Get-ChildItem claude-skills -Exclude README.md | Copy-Item -Recurse -Force -Destination "$env:USERPROFILE\.claude\skills\"
```

**macOS / Linux:**

```bash
git clone https://github.com/Hassaan146/claude-skills.git && mkdir -p ~/.claude/skills && cp -r claude-skills/*/ ~/.claude/skills/ && cp claude-skills/*.md ~/.claude/skills/ && rm -f ~/.claude/skills/README.md
```

## Skills in this collection

- **animated-website** — Turn any video into a luxury scroll-animated website with parallax effects
- **artifacts-builder** — Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS, shadcn/ui). Use for complex a
- **brand-guidelines** — Applies Anthropic's official brand colors and typography to any sort of artifact that may benefit from having Anthropic's look-and-feel. Use it when brand colors or style
- **budget-dashboard** — Generate an interactive financial dashboard as a self-contained HTML file with Apple Swiss design. Includes sliders to adjust income and expenses in real-time, donut char
- **build-for-maintenance** — "Prevents post-deployment failures by fixing their root cause during the build, not after launch. Use whenever scaffolding, building, or reviewing an app, API, or backend
- **canvas-design** — Create beautiful visual art in .png and .pdf documents using design philosophy. You should use this skill when the user asks to create a poster, piece of art, design, or 
- **caveman** — Ultra-compressed communication mode. Cuts token usage ~75% by speaking like caveman
- **changelog-generator** — Automatically creates user-facing changelogs from git commits by analyzing commit history, categorizing changes, and transforming technical commits into clear, customer-f
- **channel-expert** — "Use when a B2B SaaS founder needs to choose, prioritize, or rebalance customer acquisition channels — deciding outbound vs inbound, paid vs PLG, where to put marketing
- **competitive-ads-extractor** — Extracts and analyzes competitors' ads from ad libraries (Facebook, LinkedIn, etc.) to understand what messaging, problems, and creative approaches are working. Helps ins
- **connect-apps** — Connect Claude to external apps like Gmail, Slack, GitHub. Use this skill when the user wants to send emails, create issues, post messages, or take actions in external se
- **connect** — Connect Claude to any app. Send emails, create issues, post messages, update databases - take real actions across Gmail, Slack, GitHub, Notion, and 1000+ services.
- **consolidate-memory** — "Reflective pass over your memory files — merge duplicates, fix stale facts, prune the index."
- **content-research-writer** — Assists in writing high-quality content by conducting research, adding citations, improving hooks, iterating on outlines, and providing real-time feedback on each section
- **contract-reviewer** — Review any contract and flag what matters before you sign. Use this skill when the user says "review this contract", "should I sign this", "check this agreement", "contra
- **copywriter-skill** — Use when the user needs to write, rewrite, review, or critique commercial copy meant to drive
- **customize** — Show how to customize these skills to your specific use case. Use this skill when the user says "customize", "customize my skills", "how do I edit skills", "make these mi
- **data-analysis** — Use when the user needs to design, run, or audit product or GTM analytics — metric hierarchies and north stars, funnels, cohort retention, churn, pipeline velocity, for
- **design** — Use when a non-designer needs to audit a UI, generate a design spec (spacing, type scale, color tokens, grids), or build brand foundations (logo systems, palette and type
- **developer-growth-analysis** — Analyzes your recent Claude Code chat history to identify coding patterns, development gaps, and areas for improvement, curates relevant learning resources from HackerNew
- **devops** — Use when the user needs to deploy, operate, secure, or scale running infrastructure — cloud
- **difficult-conversation-prep** — Prepare for tough conversations with a script, talking points, and responses to likely pushback. Use this skill when the user says "difficult conversation", "tough conver
- **distinctive-frontend** — "Create visually distinctive, high-impact frontend interfaces that avoid generic 'AI slop' aesthetics (Inter/Roboto fonts, purple gradients, minimal animations). Applies 
- **docx** — "Use this skill whenever the user wants to create, read, edit, or manipulate Word documents (.docx files) or Word templates (.dotx files). Triggers include: any mention o
- **domain-name-brainstormer** — Generates creative domain name ideas for your project and checks availability across multiple TLDs (.com, .io, .dev, .ai, etc.). Saves hours of brainstorming and manual c
- **email-drafter** — Write professional emails for any situation — outreach, follow-ups, negotiations, updates
- **explainer-graphic** — Create visual infographics using real-world analogies
- **file-organizer** — Intelligently organizes your files and folders across your computer by understanding context, finding duplicates, suggesting better structures, and automating cleanup tas
- **image-enhancer** — Improves the quality of images, especially screenshots, by enhancing resolution, sharpness, and clarity. Perfect for preparing images for presentations, documentation, or
- **internal-comms** — A set of resources to help me write all kinds of internal communications, using the formats that my company likes to use. Claude should use this skill whenever asked to w
- **invoice-generator** — Generate a professional PDF invoice from a few details. Use this skill when the user says "create an invoice", "invoice this client", "bill them", "send an invoice", "gen
- **invoice-organizer** — Automatically organizes invoices and receipts for tax preparation by reading messy files, extracting key information, renaming them consistently, and sorting them into lo
- **langsmith-fetch** — Debug LangChain and LangGraph agents by fetching execution traces from LangSmith Studio. Use when debugging agent behavior, investigating errors, analyzing tool calls, ch
- **lead-research-assistant** — Identifies high-quality leads for your product or service by analyzing your business, searching for target companies, and providing actionable contact strategies. Perfect
- **learn** — Socratic coding tutor for vibe coders — people who build with AI but need to
- **learning-path-generator** — Create a structured learning plan for any skill or topic. Use this skill when the user says "learn", "how do I learn", "learning path", "study plan", "teach me", "roadmap
- **mcp-builder** — Guide for creating high-quality MCP (Model Context Protocol) servers that enable LLMs to interact with external services through well-designed tools. Use when building MC
- **meeting-insights-analyzer** — Analyzes meeting transcripts and recordings to uncover behavioral patterns, communication insights, and actionable feedback. Identifies when you avoid conflict, use fille
- **morning-briefing** — Daily industry scan with top content opportunities and urgency levels
- **morning** — "Render the user's morning brief as a styled HTML artifact, or set it up as a recurring weekday task. Use only when the user explicitly asks to run, see, or set up their 
- **motion-picture** — "Use when planning, auditing, or speccing a video's motion and visual craft: shot lists, storyboards, color scripts, transitions, easing, kinetic typography, pacing, rete
- **pdf** — Use this skill whenever the user wants to do anything with PDF files. This includes reading or extracting text/tables from PDFs, combining or merging multiple PDFs into o
- **plg-skill** — Use when a SaaS founder is deciding on or building a product-led growth motion — assessing PLG
- **pptx** — "Use this skill any time a .pptx or .potx file is involved in any way — as input, output, or both. This includes: creating slide decks, pitch decks, or presentations; r
- **premortem** — Pre-mortem analysis that imagines a plan has failed, then works backward to identify causes and preventions. Use before launches, major decisions, or risky initiatives to
- **pricing** — "Use when a SaaS founder needs to set, audit, or redesign pricing — choosing a value metric, structuring tiers and packaging, setting price points, designing discounts,
- **product-position** — Use when a B2B SaaS product needs upstream positioning or messaging clarity — defining who it's for, the category, competitive alternatives, differentiation, value prop
- **product-spec** — Use when the user needs to scope, write, or audit a product spec — a PRD, feature spec, user stories, acceptance criteria, or a "spec this out"/"break this into stories
- **prospecting** — Use when the user needs to find, prioritize, or engage B2B prospects — defining an ICP, tiering accounts, building or enriching lists, reading buying signals, designing
- **quick-research** — Research any topic from multiple sources and deliver a clean summary report
- **raffle-winner-picker** — Picks random winners from lists, spreadsheets, or Google Sheets for giveaways, raffles, and contests. Ensures fair, unbiased selection with transparency.
- **receipt-scanner** — Read PDF receipts and invoices, extract amounts, and build an expense report
- **redteam** — Red team adversarial analysis to find weaknesses, vulnerabilities, and failure modes. Use before launches, for security review, or when a plan feels too perfect.
- **sales-skill** — Use when the user is working a B2B SaaS deal from qualified opportunity to closed-won — preparing discovery calls, structuring demos or POCs, handling a specific object
- **schedule** — "Create or update a scheduled task that runs automatically. Use when the user says things like \"every day\", \"each morning\", \"remind me in an hour\", \"run this at no
- **script-writer-skill** — Use when the deliverable is spoken words to be performed on camera or into a mic: video and podcast scripts, hooks, and CTAs for short-form (TikTok, Reels, Shorts), YouTu
- **seo** — Use when the user wants to get found in Google or AI engines (ChatGPT, Perplexity, AI Overviews) — keyword and content strategy, technical or content SEO audits, schema
- **setup-cowork** — "Guided Cowork setup — install role-matched plugins, connect your tools, try a skill."
- **skill-creator** — Guide for creating effective skills. This skill should be used when users want to create a new skill (or update an existing skill) that extends Claude's capabilities with
- **skill-share** — A skill that creates new Claude skills and automatically shares them on Slack using Rube for seamless team collaboration and skill discovery.
- **slack-gif-creator** — Toolkit for creating animated GIFs optimized for Slack, with validators for size constraints and composable animation primitives. This skill applies when users request an
- **slide-deck-builder** — Generate visual slide decks with rich components
- **socrates** — "Socratic method teaching skill that guides users to discover answers themselves through questioning, never giving direct answers. TRIGGER when: user's message contains '
- **socratic** — Socratic questioning to examine beliefs, uncover assumptions, and develop deeper understanding. Use to challenge thinking, evaluate proposals, or teach without lecturing.
- **software-architect** — Use when the user is deciding, reviewing, or second-guessing a software architecture or tech-stack choice — monolith vs microservices vs serverless vs event-driven, bac
- **tailored-resume-generator** — Analyzes job descriptions and generates tailored resumes that highlight relevant experience, skills, and achievements to maximize interview chances
- **template-skill** — Replace with description of the skill and when Claude should use it.
- **theme-factory** — Toolkit for styling artifacts with a theme. These artifacts can be slides, docs, reportings, HTML landing pages, etc. There are 10 pre-set themes with colors/fonts that y
- **twitter-algorithm-optimizer** — Analyze and optimize tweets for maximum reach using Twitter's open-source algorithm insights. Rewrite and edit user tweets to improve engagement and visibility based on h
- **ui-styling** — Create beautiful, accessible user interfaces with shadcn/ui components (built on Radix UI + Tailwind), Tailwind CSS utility-first styling, and canvas-based visual designs
- **ui-ux-pro-max** — "UI/UX design intelligence for web and mobile. Includes 50+ styles, 161 color palettes, 57 font pairings, 161 product types, 99 UX guidelines, and 25 chart types across 1
- **vibe-coding-rules** — 31-area production-readiness standard for AI-generated apps, APIs, backends,
- **visual-page-builder** — Generate beautiful self-contained HTML pages that explain any concept visually
- **webapp-testing** — Toolkit for interacting with and testing local web applications using Playwright. Supports verifying frontend functionality, debugging UI behavior, capturing browser scre
- **workflow-visualizer** — Map any system or workflow as a beautiful interactive HTML diagram
- **xlsx** — "Use this skill any time a spreadsheet file is the primary input or output. This means any task where the user wants to: open, read, edit, or fix an existing .xlsx, .xlsm
- **youtube-downloader** — Download YouTube videos with customizable quality and format options. Use this skill when the user asks to download, save, or grab YouTube videos. Supports various qualit
- **token-optimization** — Token-optimization mode: compressed output, ~75% fewer tokens, full technical accuracy _(from ai-app-survival-kit)_
- **brainstorming** — "You MUST use this before any creative work - creating features, building components, adding functionality, or modifying behavior. Explores user inten _(from obra/superpowers)_
- **test-driven-development** — Use when implementing any feature or bugfix, before writing implementation code _(from obra/superpowers)_
- **systematic-debugging** — Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes _(from obra/superpowers)_
- **writing-plans** — Use when you have a spec or requirements for a multi-step task, before touching code _(from obra/superpowers)_
- **executing-plans** — Use when you have a written implementation plan to execute in a separate session with review checkpoints _(from obra/superpowers)_
- **requesting-code-review** — Use when completing tasks, implementing major features, or before merging to verify work meets requirements _(from obra/superpowers)_
- **verification-before-completion** — Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming _(from obra/superpowers)_
- **dispatching-parallel-agents** — Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies _(from obra/superpowers)_
- **algorithmic-art** — Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration. Use this when users request creating art using code _(from anthropics/skills)_
- **doc-coauthoring** — Guide users through a structured workflow for co-authoring documentation. Use when user wants to write documentation, proposals, technical specs, deci _(from anthropics/skills)_
- **skill-router** — Automatic skill dispatcher: reads the prompt, selects every applicable skill (one or many), runs them in order; token-optimization + caveman on by default _(custom, built for this collection)_
- **receiving-code-review** — Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires  _(from obra/superpowers)_
- **subagent-driven-development** — Use when executing implementation plans with independent tasks in the current session _(from obra/superpowers)_
- **using-git-worktrees** — Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace ex _(from obra/superpowers)_
- **using-superpowers** — Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying quest _(from obra/superpowers)_
- **writing-skills** — Use when creating new skills, editing existing skills, or verifying skills work before deployment _(from obra/superpowers)_
- **finishing-a-development-branch** — Use when implementation is complete, all tests pass, and you need to decide how to integrate the work _(from obra/superpowers)_
- **frontend-design** — Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and _(from anthropics/skills)_
- **web-artifacts-builder** — Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS, shadcn/ui _(from anthropics/skills)_
- **claude-api** — Reference for the Claude API / Anthropic SDK — model ids, pricing, params, streaming, tool use, MCP, agents, caching, token counting, model migratio _(from anthropics/skills)_
- **a11y-audit** — "Accessibility audit skill for scanning, fixing, and verifying WCAG 2.2 Level A and AA compliance across React, Next.js, Vue, Angular, Svelte, and pla _(from alirezarezvani/claude-skills)_
- **api-design-reviewer** — "Comprehensive REST API design review with automated linting, breaking-change detection, and design scorecards. Catches inconsistent conventions, miss _(from alirezarezvani/claude-skills)_
- **browser-automation** — "Use when the user asks to automate browser tasks, scrape websites, fill forms, capture screenshots, extract structured data from web pages, or build  _(from alirezarezvani/claude-skills)_
- **ci-cd-pipeline-builder** — "Generate pragmatic CI/CD pipelines from detected project stack signals — fast baseline generation, repeatable checks, environment-aware deployment  _(from alirezarezvani/claude-skills)_
- **ab-test-setup** — When the user wants to plan, design, or implement an A/B test or experiment. Also use when the user mentions "A/B test," "split test," "experiment," " _(from alirezarezvani/claude-skills)_
- **app-store-optimization** — App Store Optimization (ASO) toolkit for researching keywords, analyzing competitor rankings, generating metadata suggestions, and improving app visib _(from alirezarezvani/claude-skills)_
- **ad-creative** — "When the user needs to generate, iterate, or scale ad creative for paid advertising. Use when they say 'write ad copy,' 'generate headlines,' 'create _(from alirezarezvani/claude-skills)_
- **board-deck-builder** — "Assembles comprehensive board and investor update decks by pulling perspectives from all C-suite roles. Use when preparing board meetings, investor u _(from alirezarezvani/claude-skills)_
