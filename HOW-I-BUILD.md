# How I Build

Dec 28, 2026 · Andrew Collecott

I work directly with founders, owners and their teams, taking a business idea through the brief, design, build, testing and daily operation.

CurlyLoop is my own **adversarial multi-agent system** for developing AI platforms and agentic systems. Specialist AI agents plan, build and independently check the work. They challenge each other’s decisions, find weaknesses and send work back for correction until it passes review and testing. I direct the process, resolve conflicts and approve what goes live.

When speed matters, I start a project MVP in low-code AI-builder tools, then move the work onto custom code through this same process once it outgrows them.

## How a change moves

Not every change needs the whole team. The route depends on its size and risk: a large, risky change goes through every agent, while a small, low-risk change skips the early planning and audit, and finishes after a quick review and approval.

I keep the process light. The full process, the whole team and the competing views are only for material changes; smaller work runs a shorter path, the review scales to the risk, and the shared notes are trimmed once they grow — so the process never becomes heavier than the work itself.

## The CurlyLoop team

Each agent has one job and limits on what it may change.

| Role | Tool | Does | Cannot |
| --- | --- | --- | --- |
| Owner | Me | Decides what is built, what clients see and what goes live |  |
| Planning assistant | Hermes (DeepSeek) | Helps me set priorities and briefs the architect | Act on its own |
| Architect | Codex (ChatGPT), alt Cowork (Claude) | Audits, designs, writes handoffs, reviews every change | Edit application code unless I assign it |
| Developer | Claude Code, alt Cline (VS Code, DeepSeek) | Builds, tests and releases approved work | Expand its own access or edit its own rules |
| Interface developer | Cursor (Composer), Replit (initial UI), alt v0 Vercel | Visual and layout work | Change behaviour outside its brief |
| QA Engineer | OpenCode (Mistral) | Works alongside the developer, checking the work and sending it back until it passes | Change the work it reviews |

The agents coordinate through various shared markdown files. Every finding, approval, handoff and result is recorded there, so I never relay messages between them.

Tools shift with the job. I often run alternative tools to get competing views at each stage before a change moves forward. The roles stay fixed; the tools behind them vary.

## Rules that keep it safe

These standing rules are written down and every agent reads them at the start of each session.

- **Plain language.** Before a significant change, the business rule must be stated in one plain sentence. Jargon cannot hide an unclear rule.
- **Fix the root cause.** No prompt tweaks or patches over a deeper problem.
- **Stop when unsure.** If data is missing, unclear or unreadable, the system holds and flags it rather than guessing.
- **Human in the loop.** AI-written messages are drafts until a person reviews and sends them.
- **Approval for anything that matters.** Changes, sends, spending and releases each need my explicit yes. A past approval does not carry over.
- **Privacy first.** No credentials or personal data in logs, reports or code history.

## How I prove it works

A passing test doesn’t prove the result is right, so I check it in five ways.

- **Every confirmed fault becomes a saved test** with fictional data and a clear expected result, so the same mistake cannot quietly return.
- **Full checks run on every finished change** before it is released.
- **Live validation after release** uses test records only, and the result is recorded separately from the deployment.
- **Every AI call is traced**, so I can see what the model was given and what it returned.
- **Status is written down honestly:** each feature is marked as local, deployed or live-validated, and limits are stated rather than glossed over.

## What this means for you

- **Speed without shortcuts.** AI agents speed up the build, and every review, test and approval stays in place.
- **You see what is happening.** Every decision and its reason is written down and can be shared with you.
- **Your data stays protected.** Sensitive information stays out of logs and shared reports, and only reaches an AI model through an approved, controlled path.
- **It keeps improving after launch.** The same process maintains and extends what I build, as it does for my own products in daily use.

I use CurlyLoop to build and maintain RosieCare, an AI patient engagement platform for therapy practices, and RosieRE, the AI onboarding agent behind my own office-matching business.

## Links

**Andrew Collecott**

- [Résumé](https://andrew.curlybraces.ai/resume/)
- [Consulting Profile](https://andrew.curlybraces.ai/consulting-profile/)
- [How I Work](https://andrew.curlybraces.ai/how-i-work/)
- [LinkedIn](https://www.linkedin.com/in/andrew-collecott-6b45931a/)
- [andrew@curlybraces.ai](mailto:andrew@curlybraces.ai)

**Portfolio**

- [CurlyBraces](https://curlybraces.ai/)
- [RosieCare](https://rosie.curlybraces.ai/)
- [RosieRE](https://rosiere.curlybraces.ai/)
- [WhoDidntOpen](https://whodidntopen.curlybraces.ai/)
- [Wellspring Suites](https://www.wellspringsuites.com/)
