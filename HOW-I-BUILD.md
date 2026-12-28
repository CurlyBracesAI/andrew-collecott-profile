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
