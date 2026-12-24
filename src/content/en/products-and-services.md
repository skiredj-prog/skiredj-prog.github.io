---
title: Approach & Method
kicker: TENIR Labs · how we work
description: Compare Leap Readiness and Audit Flash, explore REG Prevent and Prepare, and learn how an observation pilot works.
lede: Start with the decision you face. Assess workflow maturity using your records or test human intervention and restart outside production.
sources: REG v0.1 Working Draft — October 21, 2026
---

## The problem

Two recurring gaps may arise in organizations:

**Upstream**: a rule is adopted, but its conditions, dependencies, and hidden assumptions stay unstated. Compliance is attempted without knowing what is truly required.

**Downstream**: systems run, procedures exist — but when accountability is needed, you cannot clearly show what is covered, partially verified, or missing.

These two service methods can examine both gaps independently or together.

## Track A — PREVENT

### From requirement to mastery

*« What does this rule actually imply for our systems, our decisions, our exposure ? »*

- **Extract**: preserve the distinction between original text and interpretation
- **Uncover**: surface hidden dependencies, edge cases, ambiguities
- **Formalize**: turn stated intent into candidate rules — flag what remains unclear
- **Map**: match controls to requirements, or identify the gap
- **Deliver**: a prevention brief listing critical assumptions, risks, and next verification steps

## Track B — PREPARE

### From systems to defensible evidence

*« If an auditor or regulator asks tomorrow, what can we actually demonstrate ? »*

- **Scope**: define what is included — and what is not
- **Inventory**: documents, configs, logs, tests — explicitly mark what is claimed but unavailable
- **Qualify**: origin, date, validity, linkage, confidence level
- **Cross-reference**: match what is expected against what is available
- **Build**: an exportable record with an explicit gap register
- **Act**: list what must be retrieved, verified, or created to complete the record

## Convergence: the gap matrix

When both tracks are populated, the method aligns:

| Expected              | Available          | Status                     |
| --------------------- | ------------------ | -------------------------- |
| Requirement clarified | Control identified | Candidate coverage — to verify |
| Requirement clarified | Control claimed ⚠️ | Needs verification         |
| Requirement clarified | Evidence missing ❌ | Gap — action required      |
| Assumption unresolved | —                  | Clarify before deciding    |
| Reference ambiguous   | —                  | Pending stable formulation |

**No cell becomes "compliant" through presence alone.** Every finding carries its source, its date, and its limits.

## What these tracks are not

An available document, a statement and a verified control carry different statuses. A gap remains visible and explains which conclusions it prevents. The summary helps choose the next check.

- ❌ They do not issue automatic certification
- ❌ They do not replace legal advice
- ❌ They do not claim real-time auditing of live systems
- ❌ They do not manufacture evidence to fill gaps

**What they are:** an honest mirror. What you see is what you can prove — no more, no less.

## Project status

Reference status as of **October 21, 2026**:

- **Version:** 0.1 — consolidated framing, Working Draft.
- **Available:** a public simulated example, with no client data.
- **In development:** Discovery tested on a development branch, in private preview; Translation Studio prototype; Readiness in progress.
- **To validate:** the value and format of the service through the first real engagements.

[Read the REG v0.1 framing specification — Working Draft →](/en/publications/reg-v0.1/)
[See the simulated file — no client data →](/en/offer/example/)
[Contact us →](/en/contact/)

## How we work: from discovery to pilot

Each step produces a record you can read and a decision to take. None commits you to the next one.

| Step | What happens | What you receive |
| --- | --- | --- |
| **1. Discovery** | A first conversation, or the ten-question [free report](/en/ai-readiness/?start=1), to choose one precise situation. | A framed question and an indicative starting point, not a certification. |
| **2a. [Leap Readiness](/en/offer/)** | One week on one scope: what leadership expects, against what the system actually does. | The gap map, the demonstrated maturity tier and a plan for the next tier, or a maintenance plan at tier 5. |
| **2b. [Audit Flash](/en/audit-flash/)** | Two weeks to observe and test human authorization, interruption and restart outside production. | Test scenarios, evidence, gaps and prioritized fixes. |
| **3. Prevent / Prepare** | Two methods: from requirements to candidate controls, from systems to verifiable evidence. | The gap matrix and the checks still to run. |
| **4. Observation pilot** | Considered only if an integration is justified and authorised; it blocks no operation. | Decisions and records to review within a declared scope. |
| **5. ENFORCE** | A later step, after the invariants, failure modes and guarantees have been validated. | A blocking control within a defined scope; never automatic. |

## Which service fits?

An agent sends a payment and receives no confirmation. This fictional example raises two questions.

- **Who may authorize a retry?** With [Leap Readiness](/en/offer/), we compare your rules with the available evidence. You receive a gap map, an action plan, three cost scenarios and a brief for your committee.
- **Can someone block a second attempt?** With [Audit Flash](/en/audit-flash/), we simulate the incident outside production and check who can stop the workflow and authorize a restart.

You can start with either service and skip the self-assessment.

## Five distinct roles, one question: what can be authorized and evidenced?

| Layer | Purpose | What it does not claim |
| --- | --- | --- |
| **TENIR** | Diagnostic framework for systems under pressure and the options they must preserve. | Not an API or a compliance product. |
| **[REG](/en/standard/)** | **Proposed** Runtime Execution Governance standard: standing, structure, commit, evidence and failure behavior. | A specification is not proof that an implementation conforms. |
| **[REG+](/en/architecture/)** | **Out-of-runtime** mediation of versioned normative intent, deployment assumptions and constraints, aiming at a candidate profile with invariants or an explicit rejection. | Not a shipped or certified autonomous admission engine; formalization and verification criteria remain incomplete. |
| **[TENIR-Gov](/en/portfolio/gov/)** | Software implementation of controls at the execution boundary, within a declared deployment scope. | The bounded single-host beta does not establish exactly-once external effects or universal compliance. |
| **Prevent / Prepare** | Two TENIR Labs service methods: requirements → candidate controls; systems → verifiable evidence. | Working approaches, **not another definition of REG**. |

**Core difference:** models and policies may propose an action; the authority to commit it and evidence that an external effect occurred are separate questions. A locally signed decision does not prove the provider's effect.

## Logical architecture and integration boundary

```text
Business requirement + testable assumptions + constraints
               │
        REG+ (out-of-runtime mediation)
               │ candidate profile / rejection / unknowns
               ▼
Agent or app ─────── versioned action intent
               │
               ▼
[REG controls at the execution boundary]
  1. Standing: authority, scope, expiry, revocation
  2. Structure: state, commitments, freshness, constraints
  3. Commit: action/grant/state binding, replay and race safety
               │ admissible and still-valid decision
               ▼
Authorized connector ─── external API / provider
               │ receipt or indeterminate outcome
               ▼
Reconciliation + decision and evidence ledger
```

**Minimum integration contract to agree:** agent identity and delegation; intent ID and idempotency key; canonical action and parameters; profile version and observed state; validity bounds; connector outcome; correlation and receipt provenance. Exact fields must be checked against the applicable RFCs and implementation version.

**Failure cases to test before ENFORCE:** concurrent commits, revocation between evaluation and commit, retry after lost response, stale telemetry, ledger unavailability, connector bypass and independent provider attestation. **UNKNOWN is neither success nor failure**; recovery is conditional.

This is a **target logical view**, not evidence of a live integration. Read the [detailed architecture](/en/architecture/), [published status](/en/status/) and [simulated demonstrations](/en/portfolio/demos/) to distinguish contracts, implementations and observed behavior.

## Two service methods: Prevent and Prepare

- [Products and their current status](/en/portfolio/products/) — capabilities, access and limits.
- [Services](/en/portfolio/products/#pf-available-title) — scope, process and deliverables.
- [Demonstrations](/en/portfolio/demos/) — what you can explore and what each example lets you observe.

## After Leap Readiness

When the question concerns AI, the review may cover its actual presence in tools, the data it processes, the decisions or actions it influences and the safeguards available. Reported use and observed use remain distinct.

A **non-blocking observation** pilot may be considered if integration is justified and authorized. It requires assessment of technical impact, data handling and responsibilities; it is not described as risk-free or ready for every client.

Blocking governance (**ENFORCE**) is a later step, subject to validation of invariants, failure modes and bounded guarantees. It is neither automatic nor included in Leap Readiness.

**Nothing here is a certification.**
