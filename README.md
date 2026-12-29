<img src="assets/banner.svg" width="100%" alt="Claude Skills: hundreds of skills, sorted into bundles you can install. Mixed blocks sort themselves into four even rows." />

# Claude Skills

[![Validate skills](https://github.com/Hassaan146/claude-skills/actions/workflows/validate.yml/badge.svg)](https://github.com/Hassaan146/claude-skills/actions/workflows/validate.yml)

A skill is a folder of instructions that teaches Claude one job, such as reviewing code or designing a landing page. This is my collection, sorted by job. Some are mine. Most are by other people. The catalog links each one to its source where I know it.

## Install a bundle

Add the collection once in Claude Code, then install only what you need:

```
/plugin marketplace add Hassaan146/claude-skills
/plugin install frontend@hassaan-skills
```

Swap `frontend` for any name below. Two or three bundles work better than all of them, because every installed skill takes up a little of Claude's attention.

<!-- bundles:start -->
| Bundle | For | Skills |
| --- | --- | --- |
| [`frontend`](docs/CATALOG.md#frontend) | Frontend, UI/UX, any page, app screen or component | 22 |
| [`visual`](docs/CATALOG.md#visual) | Diagrams, infographics, slides, art, images, charts | 10 |
| [`research`](docs/CATALOG.md#research) | Find out, compare, explain | 12 |
| [`learning`](docs/CATALOG.md#learning) | Learn a topic, study, be taught | 9 |
| [`documents`](docs/CATALOG.md#documents) | Word, PDF, Excel, PowerPoint, reports, invoices, CVs | 14 |
| [`writing`](docs/CATALOG.md#writing) | Any prose: edit, humanize, email, scripts, posts | 13 |
| [`seo`](docs/CATALOG.md#seo) | Get found in Google and AI search | 8 |
| [`marketing`](docs/CATALOG.md#marketing) | Campaigns, content, social, ads, launches | 23 |
| [`conversion`](docs/CATALOG.md#conversion) | Signup, forms, popups, pricing page, A/B tests | 9 |
| [`sales`](docs/CATALOG.md#sales) | Leads, outreach, deals, pricing, GTM | 14 |
| [`product`](docs/CATALOG.md#product) | Decide what to build, specs, roadmap, metrics | 14 |
| [`pressure-test`](docs/CATALOG.md#pressure-test) | Challenge an idea or plan, get an honest verdict | 11 |
| [`build`](docs/CATALOG.md#build) | Build or change software | 23 |
| [`architecture`](docs/CATALOG.md#architecture) | System design and stack choices | 9 |
| [`backend`](docs/CATALOG.md#backend) | APIs, servers, payments, integrations | 5 |
| [`data`](docs/CATALOG.md#data) | Databases, SQL, data pipelines, analysis, statistics | 11 |
| [`ai`](docs/CATALOG.md#ai) | Agents, LLM apps, RAG, MCP, prompts, ML, vision | 29 |
| [`fix`](docs/CATALOG.md#fix) | Bugs, errors, failing tests, crashes | 2 |
| [`review-ship`](docs/CATALOG.md#review-ship) | Review, test, commit, release | 20 |
| [`deploy`](docs/CATALOG.md#deploy) | Hosting, CI/CD, cloud, containers, incidents | 13 |
| [`security`](docs/CATALOG.md#security) | Secrets, vulnerabilities, privacy | 14 |
| [`automation`](docs/CATALOG.md#automation) | Browser, scraping, connected apps, schedules | 13 |
| [`planning`](docs/CATALOG.md#planning) | Plan the day, week, project, meetings | 12 |
| [`files`](docs/CATALOG.md#files) | Organize files and folders, downloads, video | 6 |
| [`skills-memory`](docs/CATALOG.md#skills-memory) | Skills, plugins, memory, Claude setup | 18 |
| [`hiring`](docs/CATALOG.md#hiring) | Jobs, interviews, hiring | 2 |
| [`compliance`](docs/CATALOG.md#compliance) | Audits and rules for regulated work: ISO, FDA, MDR, SOC 2, EU AI Act | 25 |
| [`company`](docs/CATALOG.md#company) | Running a larger company: executive reviews, board, finance, procurement | 78 |
<!-- bundles:end -->

See every skill in the [catalog](docs/CATALOG.md).

## Let Claude pick

[skill-router](skills/skill-router/SKILL.md) compares your request with every skill you have and starts the ones that fit. Type `/skill-router` before a request. It works best with the whole collection.

**macOS and Linux**

```bash
git clone https://github.com/Hassaan146/claude-skills.git
mkdir -p ~/.claude/skills && cp -r claude-skills/skills/* ~/.claude/skills/
```

**Windows (PowerShell)**

```powershell
git clone https://github.com/Hassaan146/claude-skills.git
New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\skills" | Out-Null
Copy-Item -Recurse -Force claude-skills\skills\* "$env:USERPROFILE\.claude\skills"
```

This replaces any skill of yours with the same name.

## Good ones to start with

- [vibe-coding-rules](skills/vibe-coding-rules/SKILL.md): 31 checks before you ship an app that AI helped you build. It has [its own repo](https://github.com/Hassaan146/ai-app-survival-kit).
- [dopedesign](skills/dopedesign/SKILL.md): websites that look designed, not generated. By [cheesesocrates](https://github.com/cheesesocrates/dopedesign), with a [live demo](https://dopedesign.vercel.app).
- [systematic-debugging](skills/systematic-debugging/SKILL.md): finds the cause before it touches the code. By [obra](https://github.com/obra/superpowers).
- [skill-router](skills/skill-router/SKILL.md): picks the right skills for you.

## How it is organized

```
skills/          one folder per skill
bundles.json     which skill is in which bundle, and where it came from
docs/            the catalog
licenses/        licenses of the projects collected here
scripts/         build.py checks everything and writes the catalog
```

To add a skill, put its folder in `skills/`, add its name and source to `bundles.json`, and run `python3 scripts/build.py`.

## Credits and licenses

Most of this work belongs to other people: [Alireza Rezvani](https://github.com/alirezarezvani/claude-skills), [Jesse Vincent](https://github.com/obra/superpowers), [Anthropic](https://github.com/anthropics/skills), [Julius Brussee](https://github.com/JuliusBrussee/caveman), [cheesesocrates](https://github.com/cheesesocrates/dopedesign), and others.

There is no single license for the whole collection. Each skill keeps its own: look in its folder, in [`licenses/`](licenses), or at the source linked in the catalog. The `docx`, `pdf`, `pptx`, and `xlsx` skills belong to Anthropic under its own terms, so they are not in the bundles. Get them from [Anthropic](https://github.com/anthropics/skills).

Is something here yours and missing credit? [Open an issue](https://github.com/Hassaan146/claude-skills/issues) and I will fix it.
