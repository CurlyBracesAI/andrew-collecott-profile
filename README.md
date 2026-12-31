# Consulting Profile

Dec 29, 2026 · @Andrew Collecott

I build AI SaaS platforms and agentic systems for companies and startups. Hire me to build a new product, fix one that's stuck, move your low-code workflows onto custom code, or add AI agents to the tools you already run.

- **Build from scratch.** Turn an idea, a messy business process or an early prototype into a production AI platform or agentic system, as I did with RosieCare.
- **See it in use.** RosieCare, a multi-tenant healthcare SaaS platform built for HIPAA-regulated data, helps therapy practices manage patient engagement, run nurture sequences and track analytics over time.
- **Upgrade what you have.** If your product has outgrown low-code tools, I'll rebuild it in production Python or TypeScript, as I did with RosieRE, which runs 15 AI agents and saves Wellspring Suites 30 hours a week.
- **Start with a free review.** If it's a fit, you'll get a written plan. Or start with a two-week migration sprint.

## Summary

I build AI platforms and agentic systems from scratch, taking them from your brief to a finished product. I can also build on top of the tools your business already runs. I've built several multi-agent systems this way, including [RosieCare](https://rosie.curlybraces.ai/), a multi-tenant SaaS platform.

I've also built [**CurlyLoop**](https://andrew.curlybraces.ai/how-i-work/), my own adversarial multi-agent system for developing them. Specialist AI agents plan, build and independently check the work. I direct the process, resolve conflicts and approve what goes live.

I work directly with founders, owners and their teams, taking a business idea through the brief, design, build, testing and daily operation.

I work across both low-code and custom code, and I specialize in moving businesses from low-code tools onto custom Python/TypeScript, as I did with [RosieRE](https://rosiere.curlybraces.ai/).

I come to this as an operator. I've been building automated workflows for six years, and AI platforms and agentic systems for the last two. I founded Wellspring Suites, which matches therapists and wellness professionals with office space from a network of over 100 partner suites across New York, and have run it since 2020. AI agents now handle its client onboarding, from matching clients to offices through to tour scheduling and follow-ups. I built these systems to solve problems in my own businesses and those of my clients.

## How I can help

1. **You have an idea for an AI product or SaaS platform.** I'll help you shape it, then build it, deploy it and run it, as I did with RosieCare and RosieRE.
2. **Your AI-built platform or automation is stuck.** It works in the demo but breaks with real users, or you're not sure it's safe to put in front of customers. I'll find what's breaking, fix what the AI couldn't, and add the checks that keep it working: human review where it matters, tracing and tests.
3. **You've outgrown your low-code tools.** I'll move your workflows onto custom code you own, as I did with RosieRE.
4. **You want an AI agent on top of the tools you already run.** Intake, follow-ups, scheduling, reporting, built on your CRM, email and calendar. A person approves every AI-written message before it goes to a customer. Standard automated messages can go out on their own.

**Free review to start.** Send me what you're building or what's stuck. If it's a fit, I'll look at it and come back with a written plan: what to build first, the stack, an estimate in hours and a timeline. **Or start with a two-week migration sprint:** I take the one low-code workflow that breaks most often and rebuild it in production TypeScript, with tests, tracing and version control. I estimate the hours up front.

## Selected work

**[RosieCare: multi-tenant SaaS patient engagement platform for psychotherapy practices](https://rosie.curlybraces.ai/)** (founder and product architect, developed with The Flatiron Center for Psychotherapy)

- **Built for group practices:** captures patient inquiries by email, phone and web form, drafts outreach for each stage, and runs follow-up sequences.
- **Human in the loop:** a clinician reviews every AI-drafted patient message before it's sent, through a one-tap mobile web flow.
- **Nine-stage patient journey:** covers first outreach, re-engagement and appointments. Each practice chooses who speaks at each stage: director, coordinator or treating therapist.
- **Linked to the practice's EHR (SimplePractice):** detects booked consults, offers only times from each therapist's verified calendar, and hands the patient over at the first regular session.
- **Secure patient portal:** therapist-to-patient messaging through a private link with no patient login, messages encrypted at rest, a full audit trail, and no AI access to the conversation.
- **Built for HIPAA-regulated data:** runs on AWS under a signed BAA, with an encrypted, private-network database, AI inference through AWS Bedrock, and a single privacy gate in front of every AI call.

**[RosieRE: AI onboarding agent for Wellspring Suites](https://rosiere.curlybraces.ai/)** (founder and builder). The platform runs 15 AI agents, each automating one stage of the client onboarding journey.

- **Built on top of Pipedrive:** replaces low-code automations with custom TypeScript. It reads inquiries from web forms, email, voicemail and SMS, screens 100+ partner listings with fixed rules, then uses AI to rank the matches and draft a shortlist.
- **15 agents run the full pipeline:** intake and shortlists, partner introductions, tours, follow-ups, triage reports and partner check-ins.
- **Daily follow-up workflow:** keeps a saved summary of each active client's history, decides office by office who to contact, then writes one email and text per person.
- **Human in the loop:** every AI-written message is saved as a draft that I review, edit and send. Only the standard welcome message goes out automatically.
- **Safeguards built in:** sender identity is never guessed, partners see only their own locations, recipients are re-verified before sending, and a failed step holds the draft instead of sending it.
- **Claude models chosen per task:** every call is traced in Langfuse for audit and cost tracking, and each confirmed drafting fault is saved as a regression test.
- **In daily use:** saves 30 hours of manual work a week.

**[WhoDidntOpen: proof of message for the email your software sends](https://whodidntopen.curlybraces.ai/)**

- **Daily email report:** for proposals, contracts, invoices, forms and reports, a simple daily email shows who hasn't opened a message, then drafts the follow-up.
- **HIPAA support:** offered if required.

## Currently building

- **RosieCare:** an AI chatbot and AI phone assistant so patients can book a consultation 24 hours a day, automatic appointment confirmations and reminders, and deeper EHR integrations.
- **RosieRE:** support for CRMs beyond Pipedrive, so the same agents can run on other businesses' existing systems.

## Stack used

- **RosieCare:** TypeScript, React, Node.js/Express, PostgreSQL, Drizzle ORM, AWS (ECS Fargate, RDS, Bedrock, SES, SNS, S3, Secrets Manager), GitHub Actions, Google Calendar API, Claude models, Textmagic.
- **RosieRE:** TypeScript, Node.js/Express, PostgreSQL, Railway, Pipedrive API, Fastmail, LangChain, Langfuse, Claude models, Postmark, Textmagic, Doppler.
- **Built with:** Codex, Claude Code, Cline (in VS Code), Cursor, Cowork, Hermes, OpenCode, Devin (with Figma) and v0.
- **Low-code / AI builders:** Make, n8n, Zapier, Replit and Lovable, plus Python in Make and n8n.

## Availability

I'm available 5–20 hours a week on flexible terms, as a 1099 contractor. I'm based in New York (Eastern Time) and work remotely or on-site in the city.

**[Send an inquiry](https://andrew.curlybraces.ai/contact/)** and tell me how I can help.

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
