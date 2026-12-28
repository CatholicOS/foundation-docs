# CDCF Project Lifecycle

This document describes the stages through which a technology project passes within the Catholic Digital Commons Foundation (CDCF). The process is designed to ensure mission
alignment, technical excellence, and sustainable governance.

---

## How the CDCF supports projects

The CDCF is a builder commons, not only a reviewer. Its manifesto describes its mission as to "aggregate, vet, and communalize" tools built across the Church, by providing
"institutional credibility, rigorous peer review, and shared documentation" so that "local ingenuity becomes a global resource." The gates below record what a project has
reached; at every stage the CDCF also works with the project to help it reach the next one.

- **Before a proposal.** Project teams can talk with the CDCF before proposing, to understand the criteria and shape a proposal that can meet them.
- **At each gate.** A review explains which criteria are met and what remains, so that a project knows what to work on rather than only whether it passed. Where a criterion is
  not yet met, the aim is a concrete plan to meet it.
- **During incubation.** Mentors, peer review from the CDCF's technical, theological, and canonical expertise, and shared templates and documentation help the project meet the
  remaining criteria. Lessons from one project are written up so that the next one does not start from scratch.
- **Toward graduation and beyond.** Much of the work of graduation is generalizing a tool built for one parish, diocese, or institution so that others can adopt it: documentation
  for independent deployment, configuration for local needs, conformance to shared standards. When a project is built around sensitive data from a local institution, the
  generalized project must not contain such sensitive data; in the case of training AI models on an institution's data, refer to the research memo [Synthetic Data for AI
  Development](../research/trusted-data-infrastructure-catholic-ministry.md#synthetic-data-for-ai-development).

The commons works in both directions. Institutions draw on shared tools and standards, and they also contribute back: their own tools proposed as projects, local adaptations
(such as proper calendars or local schemas), improvements, and the experience of deploying CDCF projects in practice, including incidents and near misses. A tool that serves one
diocese well can, through the commons, serve many.

---

## 1. Proposal Phase

Any community member or institution can propose a project for CDCF consideration, including a tool it has already built for its own needs.

- **Submission:** A project proposal is submitted via a formal request, including a clear statement of purpose and its potential service to the Church.
- **Initial Review:** The [Technical Advisory Council](./committees.md) (TAC) performs an initial screening for mission alignment and canonical scope.

## 2. Incubation (Gate 1)

A project accepted into incubation becomes an official CDCF candidate.

- **Entrance Criteria:** Satisfies Criterion 1 (Mission Alignment) and demonstrates a plan for satisfying Criteria 2-6.
- **Objective:** Build toward Graduation by satisfying all Gate 1 and Gate 2 criteria.
- **Mentorship:** Incubating projects may be assigned mentors to guide them through the CDCF's governance and technical standards.

## 3. Graduation (Gate 2)

A project graduates to active CDCF status when it has demonstrated operational readiness and long-term sustainability.

- **Entrance Criteria:** Satisfies all 8 CDCF Project Vetting Criteria.
- **Status:** Recognised as a mature, "active" CDCF project. It is considered ready for wide-scale deployment across Catholic institutions.

## 4. Active Status

Active projects are the core of the CDCF ecosystem.

- **Ongoing Requirements:** Must maintain satisfaction of all criteria, including regular security audits, community governance, and adherence to updated standards.
- **Governance:** Managed by a Project Management Committee (PMC) or equivalent accountable body.

## Reviews after acceptance

### Projects that were incubating before this rule

Projects listed as Incubating when this rule takes effect are assessed against Gate 1 of the [vetting criteria](./project-vetting-criteria.md), on the same terms as new
submissions. The rule takes effect on a date set by the Board.

- **Timing:** Each review is completed within 90 days of the date this rule takes effect. The project keeps its Incubating status, and its work continues, while the review is under
  way.
- **Reviewers:** Two people review each project independently, and each records an assessment before seeing the other's. Nobody reviews or votes on a project they maintain,
  contribute to, or have a financial or employment tie to. Directors and committee members also disclose conflicts and abstain as the bylaws require (Art. VIII).
- **Gaps:** An unmet criterion becomes a condition with a date and an owner. It does not by itself end incubation. A project that falls under one of the disqualifying applications
  in Criterion 1 is referred at once to the body that decides Gate 1.
- **Record:** A gate decision record is published for each project. It states the version and commit of the criteria used, the reviewers and their declared interests, the
  assessment of each criterion, the conditions, and any use of AI assistance in the review.
- **Learning:** Where the two reviewers assess the same criterion differently, the difference is noted in the record and used to improve the wording of that criterion.

### When a condition or a criterion is no longer met

This applies to every Foundation Project, incubating or active.

1. **Notice.** When a condition passes its date, or an active project stops meeting a criterion, the maintainers are told in writing what is missing.
2. **Response.** The maintainers have 30 days to meet it or to propose a new date with a reason.
3. **Decision.** If neither happens, the body that decides Gate 1 may set new conditions, return an active project to Incubating, or end its Foundation Project status and offer it
   a listing as a [Community Project](./project-types.md#community-projects). The decision and its reasons are published.
4. **Reconsideration.** The maintainers may ask for the decision to be reconsidered by people who took no part in it.

## 5. Retirement (The Attic)

A project that is no longer actively maintained or that has been superseded by other technology may be moved to the Attic.

- **Process:** Initiated by the PMC or the CDCF board when a project is no longer viable or aligned with current needs.
- **Status:** The project remains available for historical reference but is no longer officially supported or endorsed for new deployments.

---

## Data repositories and technical standards

This lifecycle applies to projects. CDCF data repositories and technical standards follow a separate process, curated by the
[Catholic Engineering Task Force](../standards/committees.md) (CETF). Software that implements or serves them is a project and follows this lifecycle.
