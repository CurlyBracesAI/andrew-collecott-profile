# Consulting Profile

Dec 27, 2026 · @Andrew Collecott

> **TL;DR**
> - **Build from scratch.** Turn an idea, a messy business process or an early prototype into a production AI agent or SaaS platform, as I did with RosieCare.
> - **See it in use.** RosieCare, a multi-tenant healthcare SaaS platform built for HIPAA-regulated data, helps therapy practices manage patient engagement, run nurture sequences and track analytics over time.
> - **Upgrade what you have.** If your product has outgrown Make, n8n or Zapier, I'll rebuild it in production Python or TypeScript, as I did with RosieRE, which runs 15 AI agents and saves Wellspring Suites 30 hours a week.
> - **Start with a free review and written plan,** or a two-week migration sprint.

## Headline

AI Product Builder and Operator | AI agents and SaaS platforms that streamline business operations | CRM and workflow automation, any industry

## Best fit

Companies and startups that want an AI agent or platform built to streamline their operations. I can work directly with owners and management to agree the brief and framework, or sit with non-technical teams such as sales and operations to map their process and automate it.

## Summary

I design and ship AI agents and platforms that sit on top of, and alongside, tools a business already runs. I have also built several multi-agent systems from scratch, including a multi-tenant SaaS platform, taking each from initial concept through architecture, deployment, and daily operation.

I’ve also built my own **adversarial multi-agent loop** for developing these systems. Different AI agents plan, build and independently check the work. They challenge each other’s decisions, find weaknesses and send work back for correction until it passes review and testing. I direct the process, resolve conflicts and approve what goes live.

I work best directly with founders and startups, taking a business idea through the brief, design, build, testing and daily operation. The same process lets me improve systems already in use, with each confirmed fault becoming a test against the same mistake happening again.

I work across both low-code and custom code, and I specialize in moving businesses from one to the other by taking agents and platforms off low-code and AI-builder tools like Make, n8n, Zapier, Replit and Lovable and onto custom Python/TypeScript, as I did moving RosieRE from Make.com and n8n automations to a custom TypeScript system.

I come to this as an operator. I've been building automated workflows for six years, and AI agents and platforms for the last two. I founded Wellspring Suites, which matches therapists and wellness professionals with office space from a network of over 100 partner suites across New York, and have run it since 2020. AI agents now handle its client onboarding, matching clients to offices, shortlist reports, introductions, tour scheduling, and follow-ups. I built these systems to solve problems in my own businesses and those of my clients.

## How I can help

1. **You have an idea for an AI product or SaaS platform.** I'll help you shape it, then build it, deploy it and run it. I did this with RosieCare, a multi-tenant healthcare SaaS application, and RosieRE, a multi-agent in-house efficiency platform.
2. **Your AI-built platform or automation is stuck.** It works in the demo but breaks with real users, or you're not sure it's safe to put in front of customers. I'll find what's breaking, fix what the AI couldn't, and add the checks that keep it working: human review where it matters, tracing and tests.
3. **You've outgrown Make, n8n or Zapier.** I'll move your workflows onto custom code you own, as I did taking RosieRE off Make.com and n8n.
4. **You want an AI agent on top of the tools you already run.** Intake, follow-ups, scheduling, reporting, built on your CRM, email and calendar, with a person approving anything that goes to a customer.

**Free review to start.** Send me what you're building or what's stuck. If it's a fit, I'll look at it and come back with a written plan: what to build first, the stack, an estimate in hours and a timeline. **Or start with a two-week migration sprint:** I take the one Make/n8n workflow that breaks most often and rebuild it in production TypeScript, with tests, tracing and version control. I estimate the hours up front.

## Selected work

**RosieCare: multi-tenant SaaS patient engagement platform for psychotherapy practices** (founder and product architect, developed with The Flatiron Center for Psychotherapy)

- Built for group practices: captures patient inquiries by email, phone, and web form, drafts stage-appropriate outreach, and runs follow-up sequences.
- Human in the loop: every AI-drafted patient message is reviewed by a clinician before sending, through a one-tap mobile web flow.
- Nine-stage patient journey across three phases (first outreach, re-engagement, appointments), with each practice choosing who speaks at each stage (director, coordinator or treating therapist), role-based permissions, inbound email pipeline and SMS messaging.
- Linked to the practice's EHR (SimplePractice) through a dedicated team member account: it detects booked consults from the practice calendar, offers appointment times only from each therapist's verified calendar availability, and hands the patient over at the first regular session. Deeper EHR integrations are on the roadmap.
- Secure patient portal: therapist-to-patient messaging through a private link with no patient login, messages encrypted at rest, a full audit trail, and no AI access to the conversation.
- Designed for HIPAA-regulated data: runs on AWS under a signed BAA, with an encrypted, private-network database, AI inference through AWS Bedrock, and a single privacy gate in front of every AI call.

**[RosieRE: AI onboarding agent for Wellspring Suites](https://curlybracesai.github.io/rosiere-case-study/)** (founder and builder). The platform runs 15 AI agents, each automating one stage of the client onboarding journey.

- Built on top of Pipedrive, replacing Make.com and n8n low-code automations with custom TypeScript. Pipedrive is the first CRM supported, with others planned. It parses inquiries from web forms, email, voicemail, and SMS, screens 100+ partner listings with deterministic rules, then uses AI to rank the matches and draft a shortlist.
- 15 agents run the full pipeline: intake & shortlists, survey updates, shortlist-only regeneration, location-partner introductions, partner notifications, intro follow-ups, tours, tour follow-ups, triage reports, partner check-ins, morning follow-ups (update summaries → make decisions → write drafts), and three backlog-triage stages (introduced to owner, in conversation with owner, actively touring).
- A three-step daily follow-up workflow: Rosie keeps a saved summary of each active client's full history, decides office by office whether to contact the client, the owner, both or nobody, then writes one consolidated email and text per person.
- Human in the loop: only the first-touch welcome sends automatically. Everything after that is saved as an unsent draft that I review, edit, and send one at a time.
- Safeguards built in: sender identity is never guessed, partners see only their own locations, recipients are re-verified before sending, and a failed step holds the draft instead of sending it.
- Claude models chosen per task (extraction, ranking, decisions and drafting), with every call traced in Langfuse for audit and cost tracking, and each confirmed drafting fault saved as a regression test.
- In daily use, saving 30 hours of manual work a week.

**WhoDidntOpen: proof of message for healthcare providers**

- For time-sensitive patient emails: a simple daily email shows who hasn't opened a message, then drafts the follow-up.
- Built for HIPAA-regulated data.

## Currently building

- **RosieCare:** an AI chatbot and AI phone assistant so patients can book a consultation 24 hours a day, automatic appointment confirmations and reminders from fixed, approved templates, and deeper integrations with the EHRs practices already use.
- **RosieRE:** support for CRMs beyond Pipedrive, so the same agents can run on top of other businesses' existing systems.

## Stack used

- **RosieCare:** TypeScript, React, Node.js/Express, PostgreSQL, Drizzle ORM, AWS (ECS Fargate, RDS, Bedrock, SES, SNS, S3, Secrets Manager), GitHub Actions, Google Calendar API, Claude models, Textmagic.
- **RosieRE:** TypeScript, Node.js/Express, PostgreSQL, Railway, Pipedrive API, Fastmail, LangChain, Langfuse, Claude models, Postmark, Textmagic, Doppler.
- **Built with:** Codex, Claude Code, Cline (VS Code), Cursor, Cowork, Hermes, DeepSeek, ChatGPT, Replit and v0 (Vercel).
- **Low-code / AI builders:** Make, n8n, Zapier, Replit, Lovable, plus Python in Make and n8n (the tools I build with when speed matters, and move off onto custom Python/TypeScript when they hit their limits).

## Availability

5–20 hours per week, flexible-term engagements, 1099. New York (Eastern Time), remote or on-site in NYC.

## Links

- LinkedIn: [linkedin.com/in/andrew-collecott-6b45931a](https://www.linkedin.com/in/andrew-collecott-6b45931a/)
- RosieCare: [rosie.curlybraces.ai](https://rosie.curlybraces.ai/)
- RosieRE: [Product case study](https://curlybracesai.github.io/rosiere-case-study/)
- GitHub profile: [github.com/CurlyBracesAI/andrew-collecott-profile](https://github.com/CurlyBracesAI/andrew-collecott-profile)
- How I Build: [github.com/CurlyBracesAI/andrew-collecott-profile/blob/main/HOW-I-BUILD.md](https://github.com/CurlyBracesAI/andrew-collecott-profile/blob/main/HOW-I-BUILD.md)
- Wellspring Suites: [wellspringsuites.com](https://www.wellspringsuites.com/)
- WhoDidntOpen: [whodidntopen.curlybraces.ai](https://whodidntopen.curlybraces.ai/)
- Curly Braces: [curlybraces.ai](https://curlybraces.ai/)

<details>
<summary><strong>How I Work</strong> (click to expand)</summary>

# How I Build

Dec 27, 2026 · Andrew Collecott

I’ve also built my own **adversarial multi-agent loop** for developing these systems. Different AI agents plan, build and independently check the work. They challenge each other’s decisions, find weaknesses and send work back for correction until it passes review and testing. I direct the process, resolve conflicts and approve what goes live.

I work best directly with founders and startups, taking a business idea through the brief, design, build, testing and daily operation. The same process lets me improve systems already in use, with each confirmed fault becoming a test against the same mistake happening again.

When speed matters I start in low-code and AI-builder tools such as Make, n8n and Replit, then move the work onto custom code through this same process once it outgrows them.

## How a change moves

Not every change needs the whole sequence. Where a change starts and ends depends on its size and risk: a large, risky change enters at the top and runs every step, while a small, low-risk change enters partway — skipping the early planning and audit — and exits sooner, after a quick review and approval.

1. **I decide the outcome.** A business problem, stated in plain English, with the result I expect.
2. **A planning agent turns it into a brief.** It records what we agreed and hands it on as a direction, not a rigid recipe.
3. **An architect agent audits first.** It reads the current code, specs and past decisions, finds the root cause and writes a handoff. It can push back if the evidence points elsewhere.
4. **A developer agent builds it.** It makes the change, adds tests and reports the cause, the change, the checks and what is still unproven.
5. **The QA engineer reviews independently.** It checks the actual changes and test results, not just the report, and sends back any corrections.
6. **I approve the release.** Committing, deploying, live runs and sending messages each need my explicit approval.
7. **It is checked live.** After deployment the system's health is confirmed, then the change is validated with test records before anyone calls it done.

I keep the process light. The full sequence, the whole team and the competing views are only for material changes; smaller work runs a shorter path, the review scales to the risk, and the shared notes are trimmed once they grow — so the process never becomes heavier than the work itself.

## The team

Each agent has one job and limits on what it may change.

| Role | Tool | Does | Cannot |
| --- | --- | --- | --- |
| Owner | Me | Decides what is built, what clients see and what goes live |  |
| Planning assistant | Hermes (DeepSeek) | Helps me set priorities and briefs the architect | Act on its own |
| Architect | Codex (ChatGPT), alt Cowork (Claude) | Audits, designs, writes handoffs, reviews every change | Edit application code unless I assign it |
| Developer | Claude Code, alt Cline (VS Code, DeepSeek) | Builds, tests and releases approved work | Expand its own access or edit its own rules |
| QA Engineer | OpenCode (Mistral) | Critically reviews each step's work before it passes to the next | Change the work it reviews |
| Interface developer | Cursor (Composer), Replit (initial UI), alt v0 Vercel | Visual and layout work | Change behaviour outside its brief |

The agents coordinate through various shared markdown files. Every finding, approval, handoff and result is recorded there, so I never relay messages between them.

Tools shift with the job. I often run alternative tools to get competing views at each stage before a change moves forward. The roles stay fixed; the tools behind them vary.

Interface work runs through the same sequence. When a change touches the screen, the Interface Developer builds the visual part within the build step and hands it to the Developer to wire up, then it goes through the same review and approval as any other change.

## Rules that keep it safe

These standing rules are written down and every agent reads them at the start of each session.

- **Plain language.** Before a significant change, the business rule must be stated in one plain sentence. Jargon cannot hide an unclear rule.
- **Fix the root cause.** No prompt tweaks or patches over a deeper problem.
- **One path, not many.** Shared logic lives in one place so channels and features cannot drift apart.
- **Fail closed.** If data is missing, unclear or unreadable, the system holds and flags it rather than guessing.
- **Human in the loop.** AI-written messages are drafts until a person reviews and sends them.
- **Approval for anything that matters.** Changes, sends, spending and releases each need my explicit yes. A past approval does not carry over.
- **Privacy first.** No credentials or personal data in logs, reports or code history.

## How I prove it works

A passing test is not treated as proof that the result is right.

- **Every confirmed fault becomes a saved test** with fictional data and a clear expected result, so the same mistake cannot quietly return.
- **Full checks run on every finished change** (type checks, build and the relevant test suites) before anything is committed.
- **Live validation after release** uses test records only, and the result is recorded separately from the deployment.
- **Every AI call is traced**, so I can see what the model was given and what it returned.
- **Status is written down honestly:** each feature is marked as local, deployed or live-validated, and limits are stated rather than glossed over.

## What this means for a client

- **Speed without shortcuts.** Agents do the typing; the review, testing and approval steps stay in place.
- **You see what is happening.** Every decision and its reason is written down and can be shared with you.
- **Your data stays protected.** Sensitive information stays out of logs and shared reports, and only reaches an AI model through an approved, controlled path.
- **It keeps improving after launch.** The same process maintains and extends what I build, as it does for my own products in daily use.

This process runs RosieCare, an AI patient engagement platform for therapy practices, and RosieRE, the AI onboarding agent behind my own office-matching business.

## Links

- LinkedIn: [linkedin.com/in/andrew-collecott-6b45931a](https://www.linkedin.com/in/andrew-collecott-6b45931a/)
- RosieCare: [rosie.curlybraces.ai](https://rosie.curlybraces.ai/)
- RosieRE: [Product case study](https://curlybracesai.github.io/rosiere-case-study/)
- GitHub profile: [github.com/CurlyBracesAI/andrew-collecott-profile](https://github.com/CurlyBracesAI/andrew-collecott-profile)
- Wellspring Suites: [wellspringsuites.com](https://www.wellspringsuites.com/)
- WhoDidntOpen: [whodidntopen.curlybraces.ai](https://whodidntopen.curlybraces.ai/)
- Curly Braces: [curlybraces.ai](https://curlybraces.ai/)

</details>
