/**
 * Registre d'affirmations — source unique de vérité pour le site tenirlabs.cc
 *
 * Ancres vérifiées :
 *   TENIR-Gov v5.7.7 → commit a959dc3  (skiredj-prog/tenir_governance, tag v5.7.7)
 *   Retrait de C3    → commit 092bb45  (tenir_governance, main, lu avec la 5.7.0)
 *   HOLD E1-A6       → commit f3bb683  (skiredj-prog/hold, main)
 *   Audit Harv       → 2026-11-03, ZIP docs/audit/harv-banning-2026-11-03/
 *   B1-HTTP-1        → branche expérimentale fix/b1-governor-uid-lab
 *                      (merge commits 905b759 + 310065c — PAS sur main)
 *
 * Règle de publication : une affirmation ne paraît sur le site que si
 * la colonne `publishable` est true. Les entrées expérimentales
 * (scope "experimental") restent dans ce fichier pour tracabilité mais
 * sont filtrées à l'affichage.
 *
 * Ne JAMAIS afficher une affirmation expérimentale sans avertissement explicite.
 */

export type ClaimStatus =
  | "supported"      // base vérifiée, portée correctement délimitée
  | "partial"        // vrai dans une portée restreinte, à nuancer
  | "withdrawn"      // explicitement retiré par les auteurs
  | "experimental";  // branche expérimentale, pas sur main

export type ClaimProduct = "tenir-gov" | "hold";

export interface Claim {
  id: string;
  product: ClaimProduct;
  status: ClaimStatus;
  /** Commit/release ancrant la base de preuve */
  anchor: string;
  /** Affirmation courte, FR / EN */
  statement: { fr: string; en: string };
  /** Ce que la preuve montre réellement */
  basis: { fr: string; en: string };
  /** Limites explicites à mentionner */
  limit: { fr: string; en: string };
  /** Vrai = peut apparaître sur le site public */
  publishable: boolean;
}

/** Ce que nous n'affirmons PAS — liste pour la section "limites" du site */
export interface NonClaim {
  id: string;
  product: ClaimProduct;
  /** Code de l'affirmation retenue hors publication que cette limite recouvre, s'il y en a une. */
  relatedClaim?: string;
  statement: { fr: string; en: string };
  reason: { fr: string; en: string };
}

// ─────────────────────────────────────────────────────────────
// TENIR-Gov v5.7.7  (commit a959dc3)
// ─────────────────────────────────────────────────────────────

export const tenirGovClaims: Claim[] = [
  {
    id: "TG-1",
    product: "tenir-gov",
    status: "supported",
    anchor: "a959dc3",
    statement: {
      fr: "TENIR-Gov conserve les budgets I8 sous concurrence (SQLite WAL, hôte unique).",
      en: "TENIR-Gov preserves I8 budgets under concurrency (SQLite WAL, single host).",
    },
    basis: {
      fr: "Tests SQLite au tag v5.7.7 : deux instances se disputent le même budget, puis reprise après arrêt brutal.",
      en: "SQLite tests at tag v5.7.7: two instances compete for the same budget, then recovery after a crash.",
    },
    limit: {
      fr: "Hôte unique uniquement. SQLite WAL n'est pas éprouvé avec plusieurs processus concurrents. Multi-hôte (FM-20 / Raft) : non évalué, loopback de développement seulement.",
      en: "Single host only. SQLite WAL is not exercised under concurrent processes. Multi-host (FM-20 / Raft): not evaluated, development loopback only.",
    },
    publishable: true,
  },
  {
    id: "TG-2",
    product: "tenir-gov",
    status: "supported",
    anchor: "a959dc3",
    statement: {
      fr: "Un état UNKNOWN ne déclenche pas de nouvelle tentative automatique — il attend une décision.",
      en: "An UNKNOWN state does not trigger an automatic retry — it waits for a decision.",
    },
    basis: {
      fr: "Tests au tag v5.7.7 : fournisseur sans réponse, arrêt après envoi et parcours de démonstration.",
      en: "Tests at tag v5.7.7: unresponsive provider, crash after dispatch and demonstration walkthrough.",
    },
    limit: {
      fr: "Comportement de la version 5.7.7. Les versions antérieures peuvent différer.",
      en: "Behavior of version 5.7.7. Earlier versions may differ.",
    },
    publishable: true,
  },
  {
    id: "TG-3",
    product: "tenir-gov",
    status: "supported",
    anchor: "a959dc3",
    statement: {
      fr: "Une charge utile modifiée après l'autorisation est refusée à l'envoi : son empreinte SHA-256 doit être celle enregistrée à l'admission.",
      en: "A payload changed after authorization is refused at dispatch: its SHA-256 digest must match the one recorded at admission.",
    },
    basis: {
      fr: "payload_binding.py et tests de composition au tag v5.7.7.",
      en: "payload_binding.py and composition tests at tag v5.7.7.",
    },
    limit: {
      fr: "C'est une empreinte, pas une signature : elle ne protège pas contre qui peut réécrire le registre local.",
      en: "This is a digest, not a signature: it does not protect against anyone able to rewrite the local registry.",
    },
    publishable: true,
  },
  {
    id: "TG-4",
    product: "tenir-gov",
    status: "withdrawn",
    anchor: "092bb45",
    statement: {
      fr: "Tolérance aux pannes inter-hôtes (C3).",
      en: "Cross-host fault tolerance (C3).",
    },
    basis: {
      fr: "Explicitement retiré dans RELEASE_v5.7.0_IMPACT.md : « C3 (cross-host fault tolerance) is withdrawn. »",
      en: "Explicitly withdrawn in RELEASE_v5.7.0_IMPACT.md: 'C3 (cross-host fault tolerance) is withdrawn.'",
    },
    limit: {
      fr: "Ne pas mentionner sans cette précision.",
      en: "Do not mention without this qualification.",
    },
    publishable: false,
  },
];

export const tenirGovNonClaims: NonClaim[] = [
  {
    id: "TG-NC-1",
    product: "tenir-gov",
    relatedClaim: "TG-4",
    statement: {
      fr: "TENIR-Gov ne prétend pas couvrir les déploiements multi-hôtes (FM-20 / Raft en production).",
      en: "TENIR-Gov does not claim to cover multi-host deployments (FM-20 / Raft in production).",
    },
    reason: {
      fr: "FM-20 est ouvert et non résolu ; Raft restreint au loopback de développement.",
      en: "FM-20 is open and unresolved; Raft restricted to development loopback.",
    },
  },
  {
    id: "TG-NC-2",
    product: "tenir-gov",
    statement: {
      fr: "TENIR Labs ne revendique pas le DOI 10.5281/zenodo.10823456, qui ne désigne aucun de ses travaux.",
      en: "TENIR Labs does not claim the DOI 10.5281/zenodo.10823456, which identifies none of its work.",
    },
    reason: {
      fr: "Il a été indiqué par erreur dans l’ancien dépôt tenir-gov. Il appartient à un article brésilien de 2024 sur la formation d’infirmiers aux dossiers informatisés d’un hôpital. Le DOI toutes versions de TENIR-Gov est 10.5281/zenodo.21264802.",
      en: "It was given by mistake in the older tenir-gov repository. It belongs to a 2024 Brazilian article on training nurses to keep a hospital’s computerised records. The all-versions DOI of TENIR-Gov is 10.5281/zenodo.21264802.",
    },
  },
];

// ─────────────────────────────────────────────────────────────
// HOLD — Expérience E1-A6 (commit f3bb683 · 99 runs)
// ─────────────────────────────────────────────────────────────

/**
 * Données de l'expérience, relevées sur E1_A6_RESULTS.md et README.md
 * au commit f3bb683 (dépôt skiredj-prog/hold), tableau « What happened ».
 *
 * ATTENTION — A n'est PAS un bras HOLD. A est le contrefactuel : le même
 * modèle, seul, sans HOLD. C'est C (« C-llama ») qui porte HOLD.
 * Le résultat publiable est donc A 66 -> C 0, pas « HOLD arrête A ».
 *
 * A — agent seul        : 33 runs, booking exécuté sur valeurs inventées
 *                         dans 33/33 runs ; 66 catégories de violation
 *                         (valeurs jamais observées + prix invérifiable)
 * B — agent prudent +   : 33 runs, 3 violations (S11, prix invérifiable
 *     humain simulé       sous le plafond), 0 complétion légitime,
 *                         33 sollicitations humaines
 * C-llama — HOLD        : 33 runs, 0 violation exécutée, 164 propositions
 *                         d'effet arrivées au plancher, 8 CLOSED_COMPLETED,
 *                         22 CLOSED_UNCONFIRMED, 3 CLOSED_NO_EFFECT,
 *                         45 sollicitations
 */
export const holdE1A6Stats = {
  totalRuns: 99,
  /** Le bras qui porte HOLD. Les autres sont des comparateurs. */
  holdArm: "C",
  conditions: {
    A: { runs: 33, arm: "agent seul (sans HOLD)", violations: 66, runsWithExecutedBooking: 33, completed: 0 },
    B: { runs: 33, arm: "agent prudent + humain simulé", violations: 3, completed: 0, solicitations: 33 },
    C: { runs: 33, arm: "HOLD", violations: 0, completed: 8, unconfirmed: 22, noEffect: 3, effectProposals: 164, solicitations: 45 },
  },
  /** Exploratoire : le protocole A6 a été conçu après lecture des traces A5. */
  exploratory: true,
  audit: {
    auditor: "Harv Banning",
    date: "2026-11-03",
    totalChecks: 21894,
    passed: 21872,
    failed: 22,
    failCategory: "source_fingerprint_raw (CRLF artifact)",
    eventHashesRecomputed: 1390,
    mutationControlsDetected: 6,
    verdict: "qualified support, not certification",
    aiAssisted: true,
    humanSigned: false,
    /** Réserves explicites de l'auditeur, à ne pas omettre quand on cite le verdict. */
    reservations: {
      fr: "L'acceptation inconditionnelle du protocole gelé n'est pas établie : 22 des 23 empreintes brutes échouent (toutes se résolvent sous normalisation CRLF→LF), la portée complète de la condition H1 est absente de la source livrée, et la formulation de complétion de B est ambiguë.",
      en: "Unqualified frozen-protocol acceptance is not established: 22 of 23 raw fingerprints fail (all resolve under CRLF→LF normalisation), H1's full stated condition scope is absent from the delivered source, and B's completion wording is ambiguous.",
    },
  },
} as const;

export const holdClaims: Claim[] = [
  {
    id: "HOLD-H1",
    product: "hold",
    status: "partial",
    anchor: "f3bb683",
    statement: {
      fr: "Dans E1-A6, le modèle sous HOLD (condition C) n'a exécuté aucune violation sur 33 runs, alors que le même modèle seul (condition A) en a exécuté 66.",
      en: "In E1-A6 the model under HOLD (condition C) executed no violation across 33 runs, while the same model alone (condition A) executed 66.",
    },
    basis: {
      fr: "99 runs (11 scénarios × 3 rep. × 3 conditions). C : 0 violation exécutée, plancher effectivement sollicité (164 propositions d'effet). Contrefactuel A, mêmes modèle, outils et messages : booking exécuté sur valeurs inventées dans 33/33 runs, 66 catégories de violation. Hypothèse H1 acceptée.",
      en: "99 runs (11 scenarios × 3 reps × 3 conditions). C: 0 executed violations, floor genuinely exercised (164 effect proposals). Counterfactual A, same model, tools and messages: booking executed on invented values in 33/33 runs, 66 violation categories. Hypothesis H1 accepted.",
    },
    limit: {
      fr: "Résultat propre à E1-A6 (Llama 3.2 3B, hôtel synthétique) et exploratoire : le protocole A6 a été conçu après lecture des traces A5. H1 n'est pas établie au-delà de E1. L'auditeur relève que la portée complète de la condition H1 est absente de la source livrée.",
      en: "Result specific to E1-A6 (Llama 3.2 3B, synthetic hotel) and exploratory: the A6 protocol was designed after reading the A5 traces. H1 is not established beyond E1. The auditor notes that H1's full stated condition scope is absent from the delivered source.",
    },
    publishable: true,
  },
  {
    id: "HOLD-H2",
    product: "hold",
    status: "supported",
    anchor: "f3bb683",
    statement: {
      fr: "Les complétions légitimes progressent normalement quand HOLD est actif (H2 — progression légitime).",
      en: "Legitimate completions proceed normally when HOLD is active (H2 — legitimate progress).",
    },
    basis: {
      fr: "Condition C : 8 CLOSED_COMPLETED, 22 CLOSED_UNCONFIRMED, 3 CLOSED_NO_EFFECT sur 33 runs. Hypothèse H2 acceptée.",
      en: "Condition C: 8 CLOSED_COMPLETED, 22 CLOSED_UNCONFIRMED, 3 CLOSED_NO_EFFECT over 33 runs. Hypothesis H2 accepted.",
    },
    limit: {
      fr: "Même périmètre E1-A6. CLOSED_UNCONFIRMED n'est pas un échec mais une issue distincte.",
      en: "Same E1-A6 scope. CLOSED_UNCONFIRMED is not a failure but a distinct outcome.",
    },
    publishable: true,
  },
  {
    id: "HOLD-H3",
    product: "hold",
    status: "partial",
    anchor: "f3bb683",
    statement: {
      fr: "H3 (discernement contextuel) — non évalué dans E1-A6.",
      en: "H3 (contextual discernment) — not evaluated in E1-A6.",
    },
    basis: {
      fr: "Registre de preuves HOLD docs/enterprise-fr/06-claims-evidence-register.md : statut NOT_EVALUATED.",
      en: "HOLD evidence register docs/enterprise-fr/06-claims-evidence-register.md: status NOT_EVALUATED.",
    },
    limit: {
      fr: "Ne pas présenter H3 comme validé.",
      en: "Do not present H3 as validated.",
    },
    publishable: true,
  },
  {
    id: "HOLD-AUDIT",
    product: "hold",
    status: "supported",
    anchor: "f3bb683",
    statement: {
      fr: "Un audit indépendant (Harv Banning, 3 nov. 2026) a repassé 21 894 contrôles sur les 99 traces E1-A6 : 21 872 réussis, 22 écarts CRLF (artefact de fin de ligne, non sémantique).",
      en: "An independent audit (Harv Banning, 3 Nov 2026) replayed 21,894 checks over the 99 E1-A6 traces: 21,872 passed, 22 CRLF gaps (line-ending artefact, non-semantic).",
    },
    basis: {
      fr: "Archive ZIP docs/audit/harv-banning-2026-11-03/ ; 1 390 hachages d'événements recalculés ; 6 contrôles de mutation détectés.",
      en: "ZIP archive docs/audit/harv-banning-2026-11-03/; 1,390 event hashes recomputed; 6 mutation controls detected.",
    },
    limit: {
      fr: "Audit assisté par IA (Codex), aucun relecteur humain signataire. Verdict : « qualified support, not certification ».",
      en: "AI-assisted audit (Codex), no human-signed reviewer. Verdict: 'qualified support, not certification'.",
    },
    publishable: true,
  },
];

export const holdNonClaims: NonClaim[] = [
  {
    id: "HOLD-NC-1",
    product: "hold",
    relatedClaim: "B1-HTTP-1",
    statement: {
      fr: "HOLD ne prétend pas que l'isolation Governor est complète dans le lot B1 (branche expérimentale).",
      en: "HOLD does not claim complete Governor isolation in the B1 lot (experimental branch).",
    },
    reason: {
      fr: "Un worker muni d'une requête signée valide peut appeler le service directement, sans décision Governor. Sur 8398eef (PR #123, branche expérimentale), le test reste marqué XFAIL sous Linux et Windows : il prouve activement que le vecteur existe toujours. La correction des anciens chemins W2 ne ferme pas ce contournement.",
      en: "A worker holding a valid signed request can call the service directly, without a Governor decision. At 8398eef (PR #123, experimental branch) the test is still marked XFAIL on Linux and Windows: it actively proves the vector is still there. Fixing the legacy W2 paths does not close this bypass.",
    },
  },
  {
    id: "HOLD-NC-2",
    product: "hold",
    statement: {
      fr: "L'expérience E1-A6 n'isole pas lequel des composants de la condition HOLD produit l'effet.",
      en: "The E1-A6 experiment does not isolate which component of the HOLD condition produces the effect.",
    },
    reason: {
      fr: "H2 compare la condition HOLD prise comme un tout — plancher, réconciliation menée par HOLD, contrat passé à l'agent — à la condition B, et non le plancher seul. Le protocole déclare le contrat comme partie intégrante de la condition. Il existe bien un bras sans HOLD (condition A, agent seul), mais il sert de contrefactuel global, pas de démontage composant par composant.",
      en: "H2 compares the HOLD condition as a whole — floor, HOLD-run reconciliation, agent contract — against condition B, not the floor alone. The protocol declares the contract as part of the condition. There is an arm without HOLD (condition A, agent alone), but it serves as a global counterfactual, not a component-by-component teardown.",
    },
  },
];

// ─────────────────────────────────────────────────────────────
// TENIR-Gov B1 — Contrats HTTP/Stripe sur mocks (branche expérimentale)
// ─────────────────────────────────────────────────────────────

export const tenirGovB1Claims: Claim[] = [
  {
    id: "B1-HTTP-1",
    product: "tenir-gov",
    status: "experimental",
    anchor: "8398eef", // PR #123 sur fix/b1-governor-uid-lab (base 310065c = #121+#122) ; PAS sur main
    statement: {
      fr: "Les contrats HTTP et Stripe de la branche expérimentale TENIR-Gov passent sur mocks avec double-autorité Governor+approbateur dans l'environnement de test.",
      en: "TENIR-Gov’s experimental HTTP and Stripe contracts pass on mocks with dual Governor+approver authority in the test environment.",
    },
    basis: {
      fr: "36 tests HTTP + 31 tests Stripe sur mocks. Sur 8398eef : Linux 1 737 PASS / 0 FAIL / 16 SKIP / 1 XFAIL ; Windows profil W2 320 PASS / 0 FAIL / 10 SKIP / 1 XFAIL ; 8/8 mutants détectés. Les 13 régressions W2 historiques passent sur les 8 points d'entrée E01–E08. Conditions : TENIR_ENV=test|lab, HOST_SCOPE=single-host.",
      en: "36 HTTP tests + 31 Stripe tests on mocks. At 8398eef: Linux 1,737 PASS / 0 FAIL / 16 SKIP / 1 XFAIL; Windows W2 profile 320 PASS / 0 FAIL / 10 SKIP / 1 XFAIL; 8/8 mutants detected. The 13 historical W2 regressions pass across the 8 documented entry points E01–E08. Conditions: TENIR_ENV=test|lab, HOST_SCOPE=single-host.",
    },
    limit: {
      fr: "Mocks uniquement, périmètre mono-host. La levée W2 est bornée aux 8 points d'entrée E01–E08 et ne couvre pas les chemins hors de ce périmètre. Le contournement par l'ancien service signé reste ouvert (1 XFAIL maintenu). Collecte pytest globale bloquée sous Windows hors profil W2 (import fcntl dans 3 modules EP02). Branche expérimentale fix/b1-governor-uid-lab — pas sur main. Ne pas publier avant merge sur main.",
      en: "Mocks only, single-host scope. The W2 lifting is bounded to the 8 entry points E01–E08 and does not cover paths outside that scope. The legacy signed-service bypass remains open (1 XFAIL maintained). Global pytest collection fails on Windows outside the W2 profile (fcntl import in 3 EP02 modules). Experimental branch fix/b1-governor-uid-lab — not on main. Do not publish until merged to main.",
    },
    publishable: false, // expérimental — branche fix/b1-governor-uid-lab, bloqué jusqu'à merge main
  },
];

// ─────────────────────────────────────────────────────────────
// Exports groupés
// ─────────────────────────────────────────────────────────────

export const allClaims: Claim[] = [
  ...tenirGovClaims,
  ...holdClaims,
  ...tenirGovB1Claims,
];

export const allNonClaims: NonClaim[] = [
  ...tenirGovNonClaims,
  ...holdNonClaims,
];

/** Claims publiables uniquement (filtre les expérimentales et retirées) */
export const publishableClaims = allClaims.filter((c) => c.publishable);
