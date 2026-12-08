/* Delivery Health Check: assessment model.
   Add a category or a statement here and the page, scoring and results adapt automatically.
   To launch a new variant (for example a programme or portfolio edition), copy this file,
   change id/title/categories and load it from a new page that uses engine.js. */
window.DHC_MODEL = {
  id: "delivery-health-check",
  version: "2.0",
  scale: [
    { label: "Not true", v: 0 },
    { label: "Less than 50% true", v: 1 },
    { label: "Mostly true", v: 2 },
    { label: "Fully true", v: 3 }
  ],
  bands: [
    { max: 44, key: "exposed", label: "Exposed", text: "This area is where projects tend to fail quietly. Treat it as a priority, not a to-do." },
    { max: 69, key: "watch", label: "Watch", text: "Partly in place. The gaps are usually invisible until pressure arrives." },
    { max: 100, key: "sound", label: "Sound", text: "A real strength. Protect it and keep it current as the project changes." }
  ],
  categories: [
    {
      id: "framing", name: "Problem framing and value",
      pmbok: "Value principle · Planning performance domain",
      why: "Many projects deliver exactly what was asked and still fail, because the problem behind the request was never framed. A solution described too early hides the real question.",
      items: [
        { t: "The problem we are solving is written in one or two sentences, in business language, and it is not a disguised solution.", critical: true },
        { t: "We can name who is affected by the problem today and the measurable outcome that will tell us it is solved." },
        { t: "The business case has been re-checked since approval, and someone has the authority to stop or change the project if it no longer holds." },
        { t: "Alternatives, including doing nothing and buying instead of building, were considered and the reasons for this approach are on record." }
      ],
      start: "Run a 60-minute framing session with the sponsor and one business owner. Produce three things on one page: the problem in business language, the outcome and how it will be measured, and what you are explicitly not solving. Get the sponsor to sign it.",
      strengthen: "Add a value checkpoint to every phase gate: is the problem still the same, is the benefit still reachable, would we start this project today? Record the answer."
    },
    {
      id: "scope", name: "Scope and requirements",
      pmbok: "Planning and Delivery performance domains",
      why: "Unclear or unowned requirements are one of the most repeated root causes in project post-mortems. Scope that is only described by what is in, grows at the edges.",
      items: [
        { t: "Every major requirement traces to a business need and has a named owner who can say yes or no." },
        { t: "What is out of scope is written down and shared as visibly as what is in scope." },
        { t: "Non-functional requirements (security, performance, operability, compliance, support) were captured early, not discovered in testing." },
        { t: "Acceptance criteria are agreed before build starts and are testable by someone who did not write them." }
      ],
      start: "Take the ten largest requirements and trace each one to a business need and a named owner. Any requirement without both is a risk. Then write the out-of-scope list and review it with the sponsor.",
      strengthen: "Introduce a lightweight rule: no requirement enters the build without an owner, an acceptance criterion and a note on non-functional impact."
    },
    {
      id: "risk", name: "Risk and uncertainty",
      pmbok: "Uncertainty performance domain · Risk principle",
      why: "A risk register that nobody reads is theatre. The value is in owners, triggers and mitigations that change what the team does this week.",
      items: [
        { t: "There is a live risk register, reviewed on a fixed rhythm, not only at kickoff." },
        { t: "Each significant risk has an owner, a trigger and a concrete mitigation or contingency, not just the word “monitor”." },
        { t: "Assumptions are logged as assumptions, each with a date by which it must be validated." },
        { t: "Risks that need a sponsor-level decision (budget, scope, date) are escalated with a recommendation and actually answered.", critical: true }
      ],
      start: "Rebuild the top ten risks together with the team. For each, write the owner, the early-warning trigger and the action you would take if it fires. Move every unvalidated assumption into the register with a deadline.",
      strengthen: "Review the register against reality: which risks happened that were not listed? Use that to sharpen the next review, and report risk exposure trends to the sponsor, not just a list."
    },
    {
      id: "decisions", name: "Decisions and change control",
      pmbok: "Governance · Change principle",
      why: "Teams lose weeks to decisions that were never made, or made and forgotten. A decision log protects the team when people change and memory fades.",
      items: [
        { t: "Significant decisions are logged: what was decided, by whom, when, why, which alternatives were rejected, and what would make us revisit it.", critical: true },
        { t: "Change requests are assessed for impact on scope, time, cost, quality and risk before they are accepted." },
        { t: "A decision that is stuck for more than a week has a named escalation path, and it gets used." },
        { t: "A new joiner can find out why the key decisions were made without asking around." }
      ],
      start: "Start a decision log today: a single table with decision, owner, date, rationale, alternatives and revisit trigger. Back-fill the five biggest decisions from the last three months. Agree a one-week limit before escalation.",
      strengthen: "Review the log monthly with the sponsor: which decisions are overdue, which were reversed, and what that says about how you frame choices."
    },
    {
      id: "sponsor", name: "Sponsor and governance",
      pmbok: "Stewardship and Leadership principles · Governance",
      why: "When a project is under-resourced or the timeline keeps extending, the team usually absorbs it. The real question is who owns that trade-off. Sponsorship is accountability, not only funding.",
      items: [
        { t: "The sponsor has a named accountability for resourcing, removing blockers and the outcome, not only for approving the budget.", critical: true },
        { t: "When time, scope or resources are squeezed, the sponsor accepts the trade-off explicitly and in writing, rather than the team absorbing it silently.", critical: true },
        { t: "Steering meetings take decisions. They are not just status reviews." },
        { t: "Governance fits the size and risk of the project, with clear thresholds for what gets escalated and to whom." }
      ],
      start: "Write a one-page sponsor charter: what the sponsor owns (resources, blockers, trade-offs, outcome), how often they are available, and what you will bring them for decision. Ask for it to be agreed, not just read.",
      strengthen: "Make trade-offs visible: every time the plan changes, present the sponsor with three options (reduce scope, move the date, add resources) and the consequence of each. Record which one they chose."
    },
    {
      id: "architecture", name: "Architecture and responsibility boundaries",
      pmbok: "Development approach and life cycle · Systems thinking principle",
      why: "Delivery stalls in the gaps between roles. If it is unclear what the enterprise architect, solution architect and delivery lead each decide, important choices are made late, by default, or by nobody.",
      items: [
        { t: "It is clear on this project who decides, who advises and who is informed across enterprise architecture, solution architecture and delivery." },
        { t: "Architecture decisions are tied to business constraints (cost, time, compliance, cost to run), and the sponsor can see the trade-offs." },
        { t: "Interfaces and integrations with other systems are designed and agreed with their owners early." },
        { t: "Shortcuts taken to meet a date are recorded as technical debt, with an owner and a plan to repay them." }
      ],
      start: "Draw a simple decision-rights table (who decides, who advises, who is informed) for the ten most important technical and delivery decisions. Review it with the architects and the sponsor in one session.",
      strengthen: "Add an architecture-and-delivery checkpoint to each increment: what did we decide, what did it cost us, and what debt did we accept on purpose?"
    },
    {
      id: "resources", name: "Resources and team",
      pmbok: "Team performance domain · Leadership principle",
      why: "A plan that assumes people who are not really available is a plan that has already slipped. Insufficient resources are rarely a surprise. They are usually a message that was not delivered, or not heard.",
      items: [
        { t: "The plan reflects the people who are actually available: named, with realistic percentages of time, leave and competing commitments." },
        { t: "Critical skills have a backup. The project does not depend on one person who cannot be replaced." },
        { t: "When resources are insufficient, it is raised early as a decision for the sponsor with options, not absorbed through overtime.", critical: true },
        { t: "Team members can say “this will not fit” or “I disagree” without a penalty." }
      ],
      start: "Build a resource-versus-demand view for the next three months using real availability, and take the gap to the sponsor as a decision, with options. Name the single points of failure and a backup for each.",
      strengthen: "Track overtime and unplanned work as signals, not as virtue. Review them with the sponsor so that capacity is a managed input, not a hidden subsidy."
    },
    {
      id: "stakeholders", name: "Stakeholders and dependencies",
      pmbok: "Stakeholder performance domain · Stakeholders principle",
      why: "Surprises come from the edges: a stakeholder nobody mapped, a dependency nobody owned, an operations team that first heard about the project at go-live.",
      items: [
        { t: "Key stakeholders are mapped (influence, interest, current stance), and each relationship has a named owner." },
        { t: "Dependencies on other teams, vendors and programmes are listed, each with a date, an owner and a named contact on the other side." },
        { t: "Stakeholders hear bad news from us early and directly, not from the grapevine." },
        { t: "Operations, support and the business are involved before go-live, not only at user acceptance testing." }
      ],
      start: "Make a one-page map of the ten stakeholders who can stop or shape the project, with their stance and your owner for each. Then list every external dependency with a date and a named person on the other side.",
      strengthen: "Check the stance of your top stakeholders every month and adjust. Include operations and support in planning from the next increment."
    },
    {
      id: "cadence", name: "Delivery cadence and measurement",
      pmbok: "Measurement, Project work and Delivery performance domains",
      why: "A date that is never re-forecast is a hope. Percent complete can look healthy right up to the day the project is not. What matters is evidence of working outcomes.",
      items: [
        { t: "Progress is measured by working outcomes delivered, not only by percent complete or hours spent." },
        { t: "The delivery date is a forecast with a range, re-estimated regularly from what the team actually delivers." },
        { t: "We can say what is on the critical path, and what would move the date." },
        { t: "Lessons are captured while the project runs, and at least one change comes out of each review." }
      ],
      start: "Replace percent complete with two numbers: outcomes delivered versus planned, and a forecast date with a range. Name the critical path and review it every week.",
      strengthen: "Share forecast trends openly with the sponsor and the team. Add one improvement per cycle, owned by a person, and check it was done."
    }
  ]
};
