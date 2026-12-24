// Public editorial snapshot, TENIR-Gov and REG both reviewed 2026-12-24.
// These are source-attributed statements, not a machine-checked certification.
// Reconcile against each upstream before moving their status forward.
export type SiteLocale = 'fr' | 'en';
const gov = 'https://github.com/skiredj-prog/tenir_governance';
// tenir_governance main as read on 2026-12-24: it names 5.7.7 as the commercial reference.
const govMain = '753e3e2af5757b4c037c7bb56594646147a1967f';
export const projectStatus = {
  reviewedAt: '2026-12-24',
  kb3: {
    status: 'enacted_doctrinal_rendering',
    source: '/versions/',
  },
  tenirGov: {
    latest: {
      version: '5.7.7',
      date: '2026-12-16',
      commit: 'a959dc3d8f9492107bf77dc9343cc2ea0626e198',
      // Annotated tag, no GitHub release: therefore no Zenodo archive and no version DOI.
      tagUrl: `${gov}/releases/tag/v5.7.7`,
      pypiUrl: 'https://pypi.org/project/tenir-governance/5.7.7/',
      measureUrl: `${gov}/blob/${govMain}/README.md#measured-state-of-577`,
      limitsUrl: `${gov}/blob/${govMain}/docs/5.7.7-scope.md`,
      status: 'published_single_host_bounded_not_reg_qualified',
      regMeasure: {
        date: '2026-12-13',
        subject: '21499b3bbc4dd44c9b3df5394de9bf0bc9fe3c11',
        instrument: '80c2963f777edf80da7f892a135238811c89f94b',
        exitCode: 2,
        conformanceStatus: 'INCOMPLETE',
        certificationStatus: 'NOT_CERTIFIABLE',
        independentReview: 'NOT_ESTABLISHED',
      },
    },
    previous: {
      version: '5.7.6',
      date: '2026-11-20',
      commit: '1881c90bb33a0cf1218df5381698c4e3c8dd4df2',
      releaseUrl: `${gov}/releases/tag/v5.7.6`,
      pypiUrl: 'https://pypi.org/project/tenir-governance/5.7.6/',
      status: 'published_single_host_pilot_not_reg_certified_security_fixes_only',
    },
    historical: {
      version: '5.7.0',
      date: '2026-10-24',
      commit: '47ef67e3efc5f3008896a7d88bebf929fa0a98f0',
      releaseUrl: `${gov}/releases/tag/v5.7.0`,
      pypiUrl: 'https://pypi.org/project/tenir-governance/5.7.0/',
      status: 'unsupported_since_2026-12-24',
    },
    neverPublished: {
      version: '5.7.5',
      commit: '42513bff3c129996cfb73060ef99c842602634b1',
    },
    supportUrl: `${gov}/blob/${govMain}/SECURITY.md#supported-versions`,
    qualification: 'single_host_bounded_not_reg_qualified',
  },
  reg: {
    sourceCommit: 'f04532792529226e3adc572b76caaddcc65b9f47',
    sourceUrl: 'https://github.com/skiredj-prog/reg-conformance/commit/f04532792529226e3adc572b76caaddcc65b9f47',
    baseline: 'frozen_RFC_0_to_7',
    revision: 'RFC-4 v0.3 ratified by author 2026-11-19, outside frozen baseline',
    revisionUrl: 'https://github.com/skiredj-prog/reg-conformance/blob/main/revisions/rfc-4-v0.3-2026-11-19.md',
    catalogue: {
      normative: 64,
      exercised: 15,
      registeredUntested: 21,
      notRegistered: 28,
      proposedRegistered: 25,
    },
    resultScope: 'not_a_certification',
  },
} as const;

export const snapshotCopy: Record<SiteLocale, {
  title: string;
  current: string;
  currentLinks: { tag: string; measure: string; limits: string };
  earlier: string;
  support: string;
  reg: string;
  scope: string;
  historic: string;
}> = {
  fr: {
    title: 'Point de situation vérifié · 24 décembre 2026',
    current: 'TENIR-Gov 5.7.7 est la version courante et la référence commerciale, publiée le 16 décembre. C’est une release technique mono-hôte à garanties bornées, non qualifiée REG : la mesure REG du 13 décembre, faite sur le commit 21499b3 de cette ligne, rend INCOMPLETE et NOT_CERTIFIABLE. Aucune revue indépendante n’est établie.',
    currentLinks: { tag: 'Tag v5.7.7', measure: 'Mesure REG', limits: 'Limites' },
    earlier: 'La 5.7.6 (20 novembre) reçoit encore les correctifs de sécurité. La 5.7.0 (24 octobre) n’est plus maintenue depuis le 24 décembre ; ses résultats restent attachés à son commit. La 5.7.5 n’a jamais été publiée.',
    support: 'Versions maintenues',
    reg: 'REG : RFC-0 à RFC-7 gelés ; révision RFC-4 v0.3 ratifiée par son auteur le 19 novembre hors baseline ; 15 propriétés normatives exercées sur 64 recensées, sans certification.',
    scope: 'Les résultats de tests et de laboratoire ne qualifient ni un déploiement client ni une production multi-hôte.',
    historic: 'Les tableaux et constats plus bas décrivent leur date de relevé ; ils ne sont pas tous des états courants.',
  },
  en: {
    title: 'Verified status snapshot · 24 December 2026',
    current: 'TENIR-Gov 5.7.7 is the current version and the commercial reference, published on 16 December. It is a single-host technical release with bounded guarantees, not REG-qualified: the 13 December REG measurement, taken on commit 21499b3 of this line, returned INCOMPLETE and NOT_CERTIFIABLE. No independent review is established.',
    currentLinks: { tag: 'Tag v5.7.7', measure: 'REG measurement', limits: 'Limitations' },
    earlier: '5.7.6 (20 November) still receives security fixes. 5.7.0 (24 October) is no longer supported as of 24 December; its results stay bound to its commit. 5.7.5 was never published.',
    support: 'Supported versions',
    reg: 'REG: RFC-0 to RFC-7 frozen; RFC-4 v0.3 author-ratified on 19 November outside the baseline; 15 of 64 normative properties exercised, no certification.',
    scope: 'Tests and laboratory results do not qualify a client deployment or multi-host production use.',
    historic: 'Tables and observations below remain dated snapshots; they are not all current states.',
  },
};
