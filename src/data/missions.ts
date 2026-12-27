import type { Locale } from './site';

export interface Mission {
  /** Contact topic and page anchor. */
  id: string;
  name: string;
  question: string;
  summary: string;
  price: string;
  duration: string;
  options: { name: string; detail: string; price: string }[];
  deliverables: string[];
  needs: string;
  limits: string;
  enquiry: string;
  /** Question asked on the contact form. */
  prompt: string;
}

// Quoted services beyond Leap Readiness and Audit Flash (offers.ts).
// Prices exclude tax, in the currency of the quote.
export function missionsFor(locale: Locale): Mission[] {
  return locale === 'fr' ? fr : en;
}

export const missionsPage = {
  fr: { slug: 'missions', href: '/missions/', label: 'Autres missions', hint: 'Atelier, conseil, essais techniques, mission sur un processus.' },
  en: { slug: 'services', href: '/en/services/', label: 'Other services', hint: 'Workshop, advisory, technical tests, one-process engagement.' },
} as const;

const fr: Mission[] = [
  {
    id: 'atelier-dirigeants',
    name: 'Atelier dirigeants',
    question: 'Que peut décider l’IA à votre place ?',
    summary: 'Votre comité décide, sur vos propres cas, ce que l’organisation délègue à l’IA, à quelles conditions et qui en répond. Aucune connaissance technique n’est nécessaire.',
    price: 'Dès 17 500 MAD', duration: '1 ou 2 jours',
    options: [
      { name: 'Journée', detail: 'Un entretien de préparation, l’atelier, la synthèse', price: '17 500 MAD' },
      { name: 'Deux jours', detail: 'La journée, puis un second jour sur deux autres décisions', price: '25 000 MAD' },
    ],
    deliverables: [
      'Une carte de délégation : ce que l’IA peut faire seule, avec un accord humain, ou jamais.',
      'Un registre des points incertains, avec un responsable et une échéance pour chacun.',
      'Une synthèse de deux pages, remise sous cinq jours ouvrés.',
    ],
    needs: 'Jusqu’à 10 participants, dont la personne qui peut arrêter une action. Aucun accès à vos systèmes.',
    limits: 'L’atelier ne vaut ni audit, ni certification, ni avis juridique.',
    enquiry: 'Proposer une date',
    prompt: 'Quelles décisions aimeriez-vous étudier, et à quelle période ?',
  },
  {
    id: 'ai-governance-advisory',
    name: 'AI Governance Advisory',
    question: 'Qui décide, qui contrôle et qui répond de l’IA ?',
    summary: 'Nous recensons vos usages de l’IA, puis nous écrivons avec vous les responsabilités et les règles de délégation. Il n’y a aucun logiciel à acheter ni à installer.',
    price: 'Dès 30 000 MAD', duration: '2 à 4 semaines',
    options: [
      { name: 'Repères', detail: '2 semaines · 1 direction, jusqu’à 5 usages', price: '30 000 MAD' },
      { name: 'Cadre', detail: '3 semaines · 2 directions, jusqu’à 10 usages, avec les règles de délégation', price: '55 000 MAD' },
      { name: 'Feuille de route', detail: '4 semaines · toute l’organisation, jusqu’à 15 usages, avec un plan sur douze mois', price: '80 000 MAD' },
    ],
    deliverables: [
      'Le registre des usages de l’IA et de ce qui se passe si elle se trompe.',
      'Le tableau des responsabilités : qui autorise, qui arrête, qui contrôle.',
      'Une restitution à la direction.',
    ],
    needs: 'Un sponsor et 4 à 12 entretiens de 45 minutes, selon la formule.',
    limits: 'La mission ne comprend ni avis juridique, ni certification, ni mise en œuvre technique.',
    enquiry: 'Demander un devis',
    prompt: 'Quels usages de l’IA voulez-vous encadrer dans votre organisation ?',
  },
  {
    id: 'execution-boundary-audit',
    name: 'Execution Boundary Audit',
    question: 'Votre système respecte-t-il ses limites sans intervention ?',
    summary: 'Nous retirons une autorisation, perdons une réponse ou envoyons deux ordres ensemble, hors production. L’Audit Flash teste le geste de vos équipes ; cette mission teste le système lui-même.',
    price: 'Dès 40 000 MAD', duration: '1 à 3 semaines',
    options: [
      { name: 'Ciblée', detail: '1 semaine · 1 système, 4 situations', price: '40 000 MAD' },
      { name: 'Standard', detail: '2 semaines · 1 système, 8 situations', price: '65 000 MAD' },
      { name: 'Étendue', detail: '3 semaines · 2 systèmes, 12 situations', price: '90 000 MAD' },
    ],
    deliverables: [
      'Un rapport par situation : l’attendu, l’observé et ce qui n’a pas été testé.',
      'Un dossier de preuves scellé, que vous pouvez vérifier hors ligne.',
      'Les scripts d’essai et des corrections classées par priorité.',
    ],
    needs: 'Un environnement d’essai isolé, sans donnée réelle, et l’autorisation écrite du propriétaire de chaque système. Nous vérifions le raccordement avant la signature.',
    limits: 'Un essai réussi vaut pour la situation testée. La mission exclut la production, la correction du code et la certification.',
    enquiry: 'Demander un devis',
    prompt: 'Quelle est l’action la plus risquée de votre agent, et sur quel système ?',
  },
  {
    id: 'tenir-enterprise',
    name: 'TENIR Enterprise',
    question: 'Peut-on suivre une règle jusqu’à la preuve du résultat ?',
    summary: 'Sur un seul processus, comme un paiement d’indemnité, nous suivons une règle de votre organisation depuis son texte jusqu’à la preuve de ce qui s’est passé.',
    price: '15 000 $', duration: '4 à 6 semaines',
    options: [
      { name: 'Périmètre signé', detail: 'Responsables nommés et accès réunis', price: '7 500 $' },
      { name: 'Plan d’essai remis', detail: 'Environnement isolé, configuration et situations à tester', price: '4 500 $' },
      { name: 'Preuves remises', detail: 'Essais, écarts, restitution et une série de nouveaux essais', price: '3 000 $' },
    ],
    deliverables: [
      'Le lien entre chaque règle, son contrôle, son essai et ses manques.',
      'Le dossier de preuves, y compris les essais non exécutés.',
      'Une note de décision pour la direction.',
    ],
    needs: 'Un responsable de la règle, un environnement d’essai autorisé et une source qui confirme le résultat. Le calendrier commence une fois les accès réunis.',
    limits: 'Les opérations restent simulées. La mission exclut la production, la certification et l’avis juridique. Le paiement ne dépend jamais de la réussite d’un essai.',
    enquiry: 'Présenter un processus',
    prompt: 'Quel processus et quelle règle d’approbation voulez-vous examiner ?',
  },
  {
    id: 'reg-conformance-assessment',
    name: 'REG Conformance Assessment · Lecture',
    question: 'Quelles garanties de votre plateforme peut-on observer ?',
    summary: 'Pour les éditeurs et les intégrateurs. Nous rapprochons la documentation d’une version précise de votre produit des exigences REG, puis nous écrivons le plan d’essai.',
    price: '5 000 $', duration: '2 semaines',
    options: [],
    deliverables: [
      'La correspondance entre votre documentation et les exigences REG.',
      'La liste des capacités absentes ou à préciser.',
      'Un plan d’essai que votre équipe peut relire.',
    ],
    needs: 'La documentation et le numéro exact de la version à examiner.',
    limits: 'Aucun essai n’est exécuté dans cette formule. Des essais font l’objet d’une proposition séparée, si un raccordement est possible. REG est un cadre proposé par TENIR Labs, qui développe aussi TENIR-Gov. Ce n’est ni une norme officielle ni une certification.',
    enquiry: 'Demander un devis',
    prompt: 'Quel produit, quelle version et quelle garantie voulez-vous examiner ?',
  },
];

const en: Mission[] = [
  {
    id: 'atelier-dirigeants',
    name: 'Executive workshop',
    question: 'What can AI decide on your behalf?',
    summary: 'Working from your own cases, your committee decides what the organization delegates to AI, under which conditions and who is accountable. No technical knowledge is needed.',
    price: 'From MAD 17,500', duration: '1 or 2 days',
    options: [
      { name: 'One day', detail: 'A preparation call, the workshop and the summary', price: 'MAD 17,500' },
      { name: 'Two days', detail: 'The first day, then a second day on two more decisions', price: 'MAD 25,000' },
    ],
    deliverables: [
      'A delegation map: what AI may do alone, with human approval, or never.',
      'A register of open questions, each with an owner and a due date.',
      'A two-page summary, delivered within five business days.',
    ],
    needs: 'Up to 10 participants, including the person who can stop an action. No access to your systems.',
    limits: 'The workshop is not an audit, a certification or legal advice.',
    enquiry: 'Suggest a date',
    prompt: 'Which decisions would you like to work on, and when?',
  },
  {
    id: 'ai-governance-advisory',
    name: 'AI Governance Advisory',
    question: 'Who decides, who checks and who answers for AI?',
    summary: 'We list how you use AI, then write the responsibilities and delegation rules with you. There is no software to buy or install.',
    price: 'From MAD 30,000', duration: '2 to 4 weeks',
    options: [
      { name: 'Baseline', detail: '2 weeks · 1 department, up to 5 uses', price: 'MAD 30,000' },
      { name: 'Framework', detail: '3 weeks · 2 departments, up to 10 uses, with delegation rules', price: 'MAD 55,000' },
      { name: 'Roadmap', detail: '4 weeks · whole organization, up to 15 uses, with a twelve-month plan', price: 'MAD 80,000' },
    ],
    deliverables: [
      'A register of AI uses and of what happens when AI is wrong.',
      'A responsibility table: who authorizes, who stops, who checks.',
      'A presentation to leadership.',
    ],
    needs: 'A sponsor and 4 to 12 interviews of 45 minutes, depending on the option.',
    limits: 'Legal advice, certification and technical implementation are not included.',
    enquiry: 'Request a quote',
    prompt: 'Which uses of AI do you want to govern in your organization?',
  },
  {
    id: 'execution-boundary-audit',
    name: 'Execution Boundary Audit',
    question: 'Does your system keep to its limits without help?',
    summary: 'Outside production, we withdraw an authorization, lose a response or send two orders at once. Audit Flash tests what your team does; this service tests the system itself.',
    price: 'From MAD 40,000', duration: '1 to 3 weeks',
    options: [
      { name: 'Focused', detail: '1 week · 1 system, 4 situations', price: 'MAD 40,000' },
      { name: 'Standard', detail: '2 weeks · 1 system, 8 situations', price: 'MAD 65,000' },
      { name: 'Extended', detail: '3 weeks · 2 systems, 12 situations', price: 'MAD 90,000' },
    ],
    deliverables: [
      'A report for each situation: what was expected, observed and left untested.',
      'A sealed evidence file that you can verify offline.',
      'The test scripts and a prioritized list of fixes.',
    ],
    needs: 'An isolated test environment with no real data, and written authorization from the owner of each system. We check the connection before you sign.',
    limits: 'A passed test covers the situation tested. Production, code fixes and certification are not included.',
    enquiry: 'Request a quote',
    prompt: 'What is the riskiest action your agent takes, and on which system?',
  },
  {
    id: 'tenir-enterprise',
    name: 'TENIR Enterprise',
    question: 'Can you follow a rule all the way to evidence of the outcome?',
    summary: 'On a single process, such as a claims payment, we follow one of your rules from its text to the evidence of what happened.',
    price: '$15,000', duration: '4 to 6 weeks',
    options: [
      { name: 'Scope signed', detail: 'Owners named and access in place', price: '$7,500' },
      { name: 'Test plan delivered', detail: 'Isolated environment, configuration and situations to test', price: '$4,500' },
      { name: 'Evidence delivered', detail: 'Tests, gaps, readout and one round of retesting', price: '$3,000' },
    ],
    deliverables: [
      'The link between each rule, its control, its test and its gaps.',
      'The evidence file, including tests that were not run.',
      'A decision brief for leadership.',
    ],
    needs: 'An owner for the rule, an authorized test environment and a source that confirms the outcome. The schedule starts once access is in place.',
    limits: 'Operations stay simulated. Production, certification and legal advice are not included. Payment never depends on a test passing.',
    enquiry: 'Present a process',
    prompt: 'Which process and approval rule do you want to examine?',
  },
  {
    id: 'reg-conformance-assessment',
    name: 'REG Conformance Assessment · Desk review',
    question: 'Which of your platform’s guarantees can be observed?',
    summary: 'For software vendors and integrators. We compare the documentation of one exact version of your product with the REG requirements, then write the test plan.',
    price: '$5,000', duration: '2 weeks',
    options: [],
    deliverables: [
      'A mapping between your documentation and the REG requirements.',
      'A list of capabilities that are missing or need clarification.',
      'A test plan your team can review.',
    ],
    needs: 'The documentation and exact version number to examine.',
    limits: 'No test is run at this stage. Testing is a separate proposal, if a connection is possible. REG is a framework proposed by TENIR Labs, which also develops TENIR-Gov. It is neither an official standard nor a certification.',
    enquiry: 'Request a quote',
    prompt: 'Which product, version and guarantee do you want to examine?',
  },
];
