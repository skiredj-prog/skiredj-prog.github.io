---
title: Status
kicker: Actual maturity · 20 November 2026 review, TENIR-Gov and REG updated 24 December 2026
description: Status of the TENIR framework, REG drafts and released TENIR-Gov (5.7.7), with explicit deployment boundaries and limitations.
lede: KB3 is the active rendering line. REG's baseline is frozen; RFC-4 v0.3 was author-ratified outside it. TENIR-Gov 5.7.7, published on 16 December, is the current version and the commercial reference, a single-host technical release with bounded guarantees, not REG-qualified. No production certification.
sources: KB3 and versioning policy; REG RFCs; TENIR-Gov v5.7.7 (tag and PyPI package of 16 December 2026; README, SECURITY.md and docs/5.7.7-scope.md at commit 753e3e2), v5.7.6 (20 November 2026) and v5.7.0 (24 October 2026) releases; historical 5.6.x change logs; harness STATUS.md
---

## Read this first

- **The framework and the standard are not the software:** KB3 and REG describe meaning lines or proposed rules.
- **The software exists as a beta:** TENIR-Gov 5.7.7 is the current version, for a controlled pilot on one host. The REG harness, run on this line on 13 December, returned an incomplete result with three declared gaps: that is not a qualification.
- **Published does not mean certified:** nothing on this page proves a customer deployment, multi-host tolerance, or exactly-once external effect.

## TENIR-Gov 5.7.7 in three dimensions

<div class="table-scroll">
<table class="fit">
  <thead><tr><th>Dimension</th><th>State on 24 December 2026</th></tr></thead>
  <tbody>
    <tr><th scope="row">Technical availability</th><td>Published on 16 December 2026: <a href="https://pypi.org/project/tenir-governance/5.7.7/">PyPI package</a> and <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7">tag v5.7.7</a>, on commit <code>a959dc3</code>. There is no GitHub release and no Zenodo archive, so this version has no DOI of its own: cite the tag.</td></tr>
    <tr><th scope="row">Guarantees</th><td>Limited to the documented and tested scope: one host, one governor process, controlled pilot. FM-20 stays open; multi-host is disabled. <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/docs/5.7.7-scope.md">Three guarantees are excluded</a>: an authority still valid at the time of effect, a signed receipt for every outcome, a bounded delay for revocations to propagate.</td></tr>
    <tr><th scope="row">Qualification</th><td>Not established. The <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/README.md#measured-state-of-577">REG measurement of 13 December 2026</a> returned <code>INCOMPLETE</code> and <code>NOT_CERTIFIABLE</code>. No independent review is established, and end-to-end integration is not demonstrated.</td></tr>
  </tbody>
</table>
</div>

## What the 13 December REG measurement returned

<p>A measurement binds a subject and an instrument: commit <code>21499b3bbc4dd44c9b3df5394de9bf0bc9fe3c11</code> of TENIR-Gov and commit <code>80c2963f777edf80da7f892a135238811c89f94b</code> of reg-conformance, under CPython 3.12.3 with pinned dependencies. The exit code is 2, which is not a PASS. <a href="https://github.com/skiredj-prog/tenir_governance/compare/21499b3bbc4dd44c9b3df5394de9bf0bc9fe3c11...a959dc3d8f9492107bf77dc9343cc2ea0626e198">Between that commit and tag v5.7.7</a>, only five documents and one demo script that is not in the package change. The tag itself was not measured.</p>

<div class="table-scroll">
<table class="fit">
  <thead><tr><th>Result of the harness’s 61 rows</th><th>Count</th></tr></thead>
  <tbody>
    <tr><td>PASS: the vectors exercised found nothing</td><td>21</td></tr>
    <tr><td>Declared implementation gap (<code>CT-R4-004a</code>, <code>CT-R4-007</code>, <code>CT-R3-002</code>)</td><td>3</td></tr>
    <tr><td>Exercised by a check, outside the exit code</td><td>1</td></tr>
    <tr><td>Not specified by a ratified text</td><td>29</td></tr>
    <tr><td>Outside the declared perimeter</td><td>4</td></tr>
    <tr><td>Not applicable</td><td>3</td></tr>
    <tr><td>FAIL</td><td>0</td></tr>
  </tbody>
</table>
</div>

<p>So 25 of the 61 rows are actually exercised. The absence of a FAIL is neither conformance nor certification.</p>

## Where each namespace stands

<table>
  <thead><tr><th>Namespace</th><th>State the sources themselves assume</th></tr></thead>
  <tbody>
    <tr><td>TENIR 2.0</td><td>Name of the framework in the canon namespace. That name is not, by itself, the enactment of KB3.</td></tr>
    <tr><td>KB3</td><td>Enacted, active doctrinal rendering line, by the owner’s declaration of 19 October 2026. The files provided with that declaration contain no signed record under <code>00_GOVERNANCE/04_DECISIONS_AND_RATIFICATIONS</code>. A document layer, outside the code. KB3 renders meaning; it does not create sovereign meaning and is not a new constitution. Specialized services or applications may wrap or extend it; they must not redefine it. TENIR-Gov should align to it; it is not KB3.</td></tr>
    <tr><td>KB2</td><td>Prior rendering line, continuity only. No simultaneous active authority with KB3. The build of 30 March 2026 is kept. The note that once named it active, at institution, is historical context, not current authority. KB1.1 is historical. Written and curated with assistance; author Abdelaziz Skiredj.</td></tr>
    <tr><td>REG</td><td>Frozen RFC-0 through RFC-7 baseline; RFC-4 v0.3 ratified by its author on 19 November 2026 outside the frozen baseline. Not a standard adopted by an external body, and not a runtime certification.</td></tr>
    <tr><td>TENIR-Gov</td><td>Open-source beta software (“Development Status :: 4 - Beta”). Current version: <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7">v5.7.7</a>, published on 16 December 2026. A published release is not evidence of a qualified customer deployment.</td></tr>
    <tr><td>5.7.7</td><td><a href="https://pypi.org/project/tenir-governance/5.7.7/">PyPI package 5.7.7</a>, published 16 December 2026; tag <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7">v5.7.7</a> on commit <code>a959dc3d8f9492107bf77dc9343cc2ea0626e198</code>. Single-host technical release with bounded guarantees, not REG-qualified. A 5.7.6 caller must adapt its code: the composition client requires a maximum HOLD duration (<code>τ_K</code>) and its source, and an absent mandatory measure holds the action (HOLD) unless a veto is already established. The <a href="https://github.com/skiredj-prog/tenir_governance/blob/v5.7.7/CHANGELOG.md">changelog</a> details the upgrade.</td></tr>
    <tr><td>5.7.6</td><td>GitHub release and <a href="https://pypi.org/project/tenir-governance/5.7.6/">PyPI package 5.7.6</a>, published 20 November 2026; tag <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.6">v5.7.6</a> on commit <code>1881c90bb33a0cf1218df5381698c4e3c8dd4df2</code>. Previous version of the same single-host line; it still receives security fixes. On 22 November, the REG v0.7.0 harness run on this package did not reach a PASS. It follows 5.7.5 (<code>42513bf</code>): merged into main on 20 November, but never published (no tag, no GitHub release, no PyPI package).</td></tr>
    <tr><td>5.7.0</td><td>GitHub release and <a href="https://pypi.org/project/tenir-governance/5.7.0/">PyPI package 5.7.0</a>, published 24 October 2026; tag <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.0">v5.7.0</a> on commit <code>47ef67e3efc5f3008896a7d88bebf929fa0a98f0</code>. It is <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/SECURITY.md#supported-versions">no longer supported as of 24 December 2026</a>: upgrade to 5.7.7. It remains the declared target of the reg-conformance suite.</td></tr>
    <tr><td>5.6.1</td><td>Published on PyPI on 20 October 2026. The changelog reviewed on 19 October still said “Pending release”: that wording predates the publication.</td></tr>
    <tr><td>S1 harness</td><td>Laboratory validation on tested interleavings. Non-certification written at the head of the repository.</td></tr>
    <tr><td>Schemas v1</td><td>Publishable bundle of February 2026, example hosts, stubs acknowledged.</td></tr>
  </tbody>
</table>


## Published deployment boundary

<p>The <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/docs/DEPLOYMENT_BOUNDARIES_V5.7.0.md">deployment boundaries</a> written for v5.7.0 still hold for 5.7.6 and 5.7.7. The <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/README.md">README</a> separates publication, CI success and deployment qualification. The published boundary is <strong>bounded single-host</strong> operation with a verified production manifest and configured durable registry; that manifest must name the installed version, or production startup is refused. Publication does not prove that a customer has deployed the package, an external exactly-once effect, or multi-host C3 tolerance. Test figures require a named commit, environment and test selection; historical coverage figures are not guarantees for this release.</p>

## Historical 5.6.0 audit (not the current version)

<p>The earlier illustrative document reported three findings on v5.6.0. Keeping them here preserves the history; it neither proves that they persist nor that every 5.7.x configuration remediates them:</p>
<ul>
  <li><strong>F-01, commit.</strong> <code>reconcile_commit()</code> might force a mutation without re-checking capacity. A RELEASED state might become COMMITTED, violating I8.</li>
  <li><strong>F-02, normalisation.</strong> <code>register_resource()</code> would reset state. After a crash or reload, an available-resource signal might become false.</li>
  <li><strong>F-03, assessment.</strong> The linearizability checker would be invalid. LIN evidence might contain false positives.</li>
</ul>

<p>The then-unpublished 5.6.1 changelog described corrections: reject <code>reconcile_commit()</code> unless the reservation is RESERVED, non-destructive resource registration, and further safety corrections “under review”, including the linearizability checker. The excluded perimeter is explicit: Byzantine tolerance, hardened authenticated transport, third-party attestation, proof of exactly-once external effect. An earlier Raft run is reported: 46 tests passed on commit <code>8203705</code>, GitHub run <code>39205580977</code>, Python 3.11.17, localhost. This site does not replay those tests. For conclusions about a published version, consult its tagged source, scoped CI results and a corresponding deployment manifest.</p>

<p>The communication freeze described by the earlier illustrative document was a historical prerequisite to v5.7.0. The release has since been published; publication does not turn tests into certification or establish production suitability for every deployment.</p>

<p>The current published package is <a href="https://pypi.org/project/tenir-governance/5.7.7/">tenir-governance 5.7.7</a> (beta line). Two SSRN working papers are recorded on the <a href="/en/publications/">Publications</a> page: <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7291620">7291620</a> and <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7197218">7197218</a>. They do not certify the runtime, and they are not KB3.</p>

## Test counts, each bound to its version

<p>For 5.7.7, the <a href="https://github.com/skiredj-prog/tenir_governance/actions/runs/49710533380">release run</a>, on the tagged commit, reports 1,686 passing tests under Python 3.12.16. That total includes the 81 Raft loopback tests, which are also run on their own: do not add the two numbers.</p>

<p>Older R5/R4 documents describe different test scopes: the v5.6.0 changelog recorded 787 tests; an older <code>tenir_governance</code> README cited 733 tests and v5.4.2. The <code>tenir-governance</code> README speaks of 557 tests and 96% coverage for R5. The <code>tenir-gov</code> README speaks of 313 tests. Those historical statements from different files are neither a single series nor measurements of a 5.7.x version. None of those counts was replayed for this site.</p>

## What is not established

<ul>
  <li>Production certification, an independent audit, or evidence that a customer deployment has a validated manifest binding evidence to its real host.</li>
  <li>Byzantine tolerance or <strong>multi-host C3</strong> fault tolerance: neither is claimed for 5.7.7. Production multi-host Raft remains blocked by FM-20.</li>
  <li>Exactly-once external effect. Silence is not non-execution. The manuscript treats this as the E1–E3 limit, not as a deployed theorem.</li>
  <li>Key rotation and a signed trust anchor in the S11 harness.</li>
  <li>Adopters, contracts, or results of a UM6P programme. The profile names <code>partner_a</code> and <code>partner_b</code> exist in the code. They do not document a deployment.</li>
  <li>Blueprint v4.4, cited by the code and by the manuscript, absent from the cloned trees.</li>
</ul>

## What the sources themselves leave open

<p>The prior rendering line asks the chassis to consume a complete TENIR 2.0 object instead of letting the implementation define the doctrine. KB3, without creating a new canon, further asks for one rendering line at a time, visible compliance class and degraded status, no silent renaming of the machine contract, execution mode kept separate from posture, and a public surface that states what it simplifies. The 5.7.0 drawing asks for safe reconciliation, non-destructive persistence, a reliable linearizability validator, and hardened consensus transport. The conformance README asks for <code>deployment.manifest</code> before any external audit. The harness STATUS.md asks readers to keep the non-certification sentence, and lists documentary remainder outside the repository. The versioning policy asks every surface to declare the authority it does not have. None of those asks is closed by this page.</p>
