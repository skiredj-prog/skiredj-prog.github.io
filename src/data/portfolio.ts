// Editorial portfolio pages prepared for review. Distinguish project declarations from verified releases.
// PR #24 is the governing catalogue; this is not a new product taxonomy.
export type PortfolioLocale = 'fr' | 'en';
export type PortfolioKind = 'product' | 'service' | 'demo' | 'foundation';
export interface PortfolioEntry {
  id: string;
  kind: PortfolioKind;
  title: string;
  tagline: string;
  status: string;
  pain: string;
  when: string;
  examines: string;
  inputs: string;
  output: string;
  relationships: string;
  maturity: string;
  limits: string;
  next: string;
  nextHref: string;
  nextLabel: string;
  related: string[];
  sources: { label: string; href: string }[];
}
/** Paid services have dedicated pages. Profiles for instruments live in the portfolio. */
export function profilePath(locale: PortfolioLocale, id: string) {
  if (id === 'diagnostic') return locale === 'fr' ? '/offre/' : '/en/offer/';
  const prefix = locale === 'fr' ? '/' : '/en/';
  return prefix + (id === 'audit-flash' ? 'audit-flash/' : 'portfolio/' + id + '/');
}
export const portfolioOrder = ['diagnostic','audit-flash','prevent','prepare','explorer','discovery','mediation','xray','translation','gov','conformance','reg-arch','technical','experiences','control-tower','reg-demo'] as const;
export const portfolio: Record<PortfolioLocale, Record<string, PortfolioEntry>> = {
fr: {
  diagnostic: {
    id:'diagnostic',kind:'service',title:'Leap Readiness',
    tagline:'Savoir où vous en êtes, sur pièces, avant de laisser un agent agir davantage.',
    status:'Maturité d’un flux · Une semaine',
    pain:'La direction attend une chose, le système en fait une autre, et personne ne peut dire sur pièces où passe l’écart.',
    when:'Avant de donner plus d’autonomie à un agent, avant un passage en production, ou quand un comité doit approuver.',
    examines:'Une décision ou un flux, lu sur sept niveaux : stratégie d’entreprise, ambition IA, organisation, processus, infrastructure, valeur et assurance.',
    inputs:'Documents, exports et entretiens : cadrage, sponsor, atelier avec les personnes qui font tourner le système. Aucun accès en production.',
    output:'La carte des écarts avec le palier de maturité démontré, le plan pour atteindre le palier suivant, des projections en trois scénarios et une note de direction d’une page.',
    relationships:'La méthode est celle de REG (Prevent, Prepare). TENIR-Gov peut être l’un des moyens du plan, à partir du palier 2.',
    maturity:'Offre définie le 17 novembre 2026. Aucun résultat de mission n’est encore publié.',
    limits:'Ni certification, ni avis juridique, ni avis de conformité. Aucun accès à la production.',
    next:'Décrire le périmètre et la décision à prendre ; le cadrage fixe le mode et les pièces.',
    nextHref:'/contact/',nextLabel:'Décrire votre périmètre',related:['prevent','prepare','gov'],
    sources:[{label:'L’offre',href:'/offre/'}]
  },
  'audit-flash': {
    id:'audit-flash',kind:'service',title:'Audit Flash',
    tagline:'Qui peut arrêter une action et autoriser sa reprise ?',
    status:'Contrôle humain · Deux semaines',
    pain:'Une action risque de se répéter alors que son résultat reste inconnu.',
    when:'Pour tester la capacité d’intervention de votre équipe.',
    examines:'Validation humaine, arrêt, contrôle de l’état et reprise.',
    inputs:'Flux convenu, opérateur habilité, environnement de test isolé, données synthétiques et journaux.',
    output:'Scénarios, preuves disponibles, écarts, points non testés et corrections prioritaires.',
    relationships:'Mission indépendante de Leap Readiness.',
    maturity:'Périmètre et forfait convenus avant les essais.',
    limits:'Aucune opération en production, certification ou garantie de résultat.',
    next:'Décrire le flux et les accès de test disponibles.',
    nextHref:'/contact/',nextLabel:'Demander un devis',related:['diagnostic'],
    sources:[{label:'Audit Flash',href:'/audit-flash/'}]
  },
  prevent: {
    id:'prevent',kind:'product',title:'REG Prevent',
    tagline:'Une exigence à appliquer. Quelles conditions faut-il vérifier ?',
    status:'Working Draft v0.1 · démarche pilote bornée',
    pain:'Le texte existe. Ce qu’il implique pour les systèmes, les décisions et les contrôles reste à éclaircir.',
    when:'Pendant une conception, après un changement de règle ou pour réexaminer les contrôles d’une action importante.',
    examines:'Exigences → conditions d’autorité, réversibilité, doublons, incertitudes d’effet → contrôles candidats.',
    inputs:'Exigences ou politiques versionnées, contexte métier, périmètre de l’action, décisions concernées, personnes habilitées et hypothèses.',
    output:'Carte de contrôles candidats, hypothèses critiques, risques à examiner et vérifications prioritaires ; REG Prevention Brief proposé.',
    relationships:'Peut partir de REG Translation Studio ou de documents existants. Complémentaire à REG Prepare ; ni passage obligé ni préalable technique imposé.',
    maturity:'Cadrage REG v0.1 publié comme Working Draft ; workflow pilote en construction et en test, non validé comme produit de production.',
    limits:'Ne crée aucune propriété formellement admise ; ne délivre ni validation réglementaire ni permission d’exécuter.',
    next:'Examiner une exigence réelle avec son responsable, puis tester un contrôle candidat dans un périmètre convenu.',
    nextHref:'/contact/',nextLabel:'Discuter d’un pilote Prevent',related:['translation','prepare','diagnostic','technical'],
    sources:[{label:'Spécification REG v0.1',href:'/publications/reg-v0.1/'},{label:'Produits REG existants',href:'/produits-et-services/'}]
  },
  prepare: {
    id:'prepare',kind:'product',title:'REG Prepare',
    tagline:'Que pouvons-nous réellement démontrer ?',
    status:'Working Draft v0.1 · démarche pilote bornée',
    pain:'Un contrôle est annoncé, une procédure est décrite. Reste à retrouver ce qui existe et ce qui a vraiment été vérifié.',
    when:'Avant une revue, un lancement ou un audit, après un incident, ou lorsqu’une décision dépend de preuves à retrouver.',
    examines:'Responsabilités, sources, dates, configurations, journaux et tests ; couverture possible et lacunes de vérification.',
    inputs:'Question bornée, périmètre de systèmes, exigences, responsables, pièces et traces disponibles avec leur provenance.',
    output:'Dossier d’état des preuves, matrice des affirmations étayées ou non, registre des inconnues et plan de vérification.',
    relationships:'Peut fonctionner seul ou avec REG Prevent. Peut exploiter des traces d’un TENIR-Gov autorisé, sans leur attribuer une valeur non démontrée.',
    maturity:'Méthode en Working Draft ; Evidence Readiness Pack ciblé, à construire et éprouver dans des pilotes.',
    limits:'Un fichier, un hash ou un journal ne suffit pas à prouver la vérité, l’effet externe ou la conformité.',
    next:'Choisir une affirmation importante et inventorier ensemble les pièces qui peuvent réellement l’étayer.',
    nextHref:'/contact/',nextLabel:'Parler des éléments disponibles',related:['prevent','diagnostic','gov','technical'],
    sources:[{label:'Spécification REG v0.1',href:'/publications/reg-v0.1/'},{label:'Exemple de cas simulé (ancien format)',href:'/offre/exemple/'}]
  },
  explorer:{
    id:'explorer',kind:'product',title:'REG Explorer v0.2',
    tagline:'Explorer les hypothèses et les frontières avant une décision d’architecture.',
    status:'Prototype v0.2 · READY WITH CONDITIONS · test navigateur final requis',
    pain:'Les dépendances et les conditions d’un contrôle sont dispersées entre des exigences, une architecture et des hypothèses.',
    when:'Lorsqu’une équipe veut parcourir un problème de gouvernance et rendre les questions techniques vérifiables avant une décision.',
    examines:'Des vues exploratoires et des parcours conditionnés. Les corrections P1 annoncées ne valent pas validation en production.',
    inputs:'Contexte et hypothèses explicitement bornés ; aucun accès client ou système réel n’est présumé.',
    output:'Une exploration des dépendances et des questions à vérifier ; le parcours public reste suspendu au test navigateur final.',
    relationships:'Outil exploratoire distinct de REG Discovery (catalogue d’hypothèses) et de REG Mediation (propositions PREVENT/PREPARE).',
    maturity:'v0.2 avec correctifs P1 rapportés comme intégrés. READY WITH CONDITIONS : recette navigateur finale avant tout lien de publication.',
    limits:'Pas de mise en service ni démonstration de conformité ; aucun lien public exécutable n’est actuellement qualifié dans le registre du site.',
    next:'Examiner la portée du prototype et le résultat du test final avant tout lancement public.',
    nextHref:'/contact/',nextLabel:'Demander un aperçu Explorer',related:['discovery','mediation','prevent','technical'],
    sources:[{label:'Portefeuille REG · Working Draft',href:'/publications/reg-v0.1/'}]
  },
  mediation:{
    id:'mediation',kind:'product',title:'REG Mediation',
    tagline:'Formuler des propositions PREVENT / PREPARE sans les confondre avec une admission.',
    status:'Prototype expérimental · propositions non admises',
    pain:'Une intention métier peut générer plusieurs contrôles candidats. Leur formulation ne garantit ni leur complétude ni leur admission.',
    when:'Pour comparer des interprétations et préparer une revue formelle de contraintes candidates.',
    examines:'Propositions PREVENT/PREPARE, hypothèses d’applicabilité, lacunes de complétude et preuves manquantes.',
    inputs:'Intention versionnée, sources, périmètre et autorité compétente pour arbitrer les hypothèses.',
    output:'Propositions traçables en attente de vérification ; aucune propriété admise automatiquement.',
    relationships:'Distinct de Translation Studio (traduction des exigences), de REG Discovery (hypothèses) et de REG+ (résolution/admission formelle).',
    maturity:'Prototype expérimental. Preuve de complétude réelle et qualification du mécanisme d’admission non établies.',
    limits:'Ni moteur de résolution normative démontré, ni profil admissible, ni autorisation d’exécuter.',
    next:'Sélectionner une proposition et examiner les obligations de preuve avant admission éventuelle.',
    nextHref:'/contact/',nextLabel:'Examiner une proposition',related:['translation','prevent','prepare','technical'],
    sources:[{label:'Spécification de cadrage REG',href:'/publications/reg-v0.1/'}]
  },
  conformance:{
    id:'conformance',kind:'product',title:'REG Conformance v0.7.1',
    tagline:'Soumettre un profil borné à des tests de conformité reproductibles.',
    status:'Suite open source · tag v0.7.1 · sans certification',
    pain:'Un profil annoncé comme conforme nécessite des conditions, des vecteurs de tests et des résultats attribuables.',
    when:'Pour soumettre une version précise d’un logiciel aux tests de la suite et lire ce qui passe, ce qui échoue et ce qui n’est pas testé.',
    examines:'Harnais de conformance, manifeste du profil et preuves de tests.',
    inputs:'Version et commit, profil exact, environnement loopback, artefacts signés et chaîne de confiance appropriée.',
    output:'Des résultats liés à une version et à un commit : réussites, échecs et points non testés. Jamais une certification.',
    relationships:'Implémentation de qualification indépendante de TENIR-Gov, complémentaire aux RFC et profils REG+ ; ne valide pas un déploiement physique.',
    maturity:'Version courante : tag v0.7.1 du 25 novembre 2026, sans release GitHub. La dernière release GitHub est la v0.6.1 du 21 octobre 2026 : son résultat de 46/46 PASS vaut pour TENIR-Gov v5.6.1 sur un cluster Raft loopback mono-hôte, pas pour les versions suivantes.',
    limits:'Aucune garantie C3, aucun cluster physique multi-hôte, aucune certification réglementaire. La signature seule n’authentifie pas une autorité non approuvée.',
    next:'Lire les vecteurs et le manifeste avant de citer un résultat.',
    nextHref:'https://github.com/skiredj-prog/reg-conformance/releases/tag/v0.7.1',nextLabel:'Voir le tag v0.7.1',related:['technical','gov','reg-arch','prepare'],
    sources:[{label:'Tag REG Conformance v0.7.1',href:'https://github.com/skiredj-prog/reg-conformance/releases/tag/v0.7.1'},{label:'Release REG Conformance v0.6.1 · résultat 46/46',href:'https://github.com/skiredj-prog/reg-conformance/releases/tag/v0.6.1'},{label:'Code et tests',href:'https://github.com/skiredj-prog/reg-conformance'},{label:'Statut conformance',href:'/conformance/'}]
  },
  discovery:{
    id:'discovery',kind:'product',title:'REG Discovery',tagline:'Et si une hypothèse importante nous échappait ?',
    status:'Moteur déterministe expérimental · Working Draft · site PR #13 non fusionnée',
    pain:'Les textes et les contrôles semblent couvrir le sujet. Certaines hypothèses sur le comportement du système restent pourtant sans examen.',
    when:'Au début d’un examen, face à une exigence qui paraît évidente ou pour préparer les questions à vérifier.',
    examines:'Un catalogue limité de sources et leurs hypothèses à interroger, sans prétendre analyser librement un système client.',
    inputs:'Sélection explicite de sources et hypothèses de contexte ; aucune donnée client requise pour l’aperçu présenté dans la PR.',
    output:'Catalogue borné d’hypothèses, exploration déterministe et rapport imprimable ; cinq cartes et 31 combinaisons décrites dans la PR web.',
    relationships:'Peut alimenter Prevent ou Leap Readiness. N’est ni AI Exposure X-Ray, ni Translation Studio, ni le prototype mobile de prise de rendez-vous.',
    maturity:'Moteur et rapport expérimentaux décrits ; PR d’intégration web #13 toujours en brouillon, version publique exécutable non établie.',
    limits:'Pas d’audit d’implémentation, analyse juridique, certification ou contrôle d’exécution. Pas de promesse de rapport sur données libres.',
    next:'Lire l’intention de Discovery et demander une présentation exploratoire ; ne pas confondre la prévisualisation avec un service publié.',
    nextHref:'/contact/',nextLabel:'Demander une présentation',related:['prevent','translation','xray','diagnostic'],
    sources:[{label:'PR #13 · intégration exploratoire',href:'https://github.com/skiredj-prog/skiredj-prog.github.io/pull/13'},{label:'REG v0.1',href:'/publications/reg-v0.1/'}]
  },
  xray:{
    id:'xray',kind:'product',title:'AI Exposure X-Ray',tagline:'L’IA intervient-elle déjà dans les outils du quotidien ?',
    status:'Prototype X-Ray v0.2 · non publié · non qualifié production',
    pain:'Une fonction IA peut arriver dans un logiciel sans que ses usages, les données concernées et les décisions affectées soient clairement recensés.',
    when:'Pour préparer un inventaire des usages, une politique IA ou le périmètre d’une semaine Leap Readiness.',
    examines:'Usages déclarés, exposition potentielle, rôles et contrôles connus ou incertains.',
    inputs:'Réponses attribuées, inventaire d’outils, processus, propriétaires métier et informations connues / inconnues.',
    output:'Carte exploratoire d’exposition et questions classées pour vérification.',
    relationships:'Peut aider à délimiter Leap Readiness ou REG Prevent/Prepare. Ne remplace pas REG Discovery.',
    maturity:'Prototype v0.2 non publié ; la fiche publique propose des exemples éditoriaux, pas une connexion au prototype. Révision source et déploiement du moteur non établis.',
    limits:'Les réponses déclaratives ne prouvent ni l’usage effectif, ni son absence, ni la conformité ou la couverture de contrôle.',
    next:'Commencer par un processus ou un ensemble d’outils, puis vérifier les expositions prioritaires à partir des sources.',
    nextHref:'/contact/',nextLabel:'Parler d’un processus à examiner',related:['diagnostic','discovery','prevent','prepare'],
    sources:[{label:'Cadrage REG v0.1',href:'/publications/reg-v0.1/'}]
  },
  translation:{
    id:'translation',kind:'product',title:'REG Translation Studio',tagline:'Une exigence à comprendre et à rendre vérifiable.',
    status:'Prototype exploratoire · tests internes à préparer',
    pain:'Une règle peut être compréhensible à la lecture et difficile à traduire en conditions qu’un système peut tester.',
    when:'Lorsqu’une exigence est ambiguë ou doit devenir testable, en distinguant l’interprétation proposée de sa validation.',
    examines:'Sources normatives, sens proposé, hypothèses d’applicabilité, contraintes candidates et lacunes de validation.',
    inputs:'Exigences versionnées, origine et applicabilité, responsabilité, contexte technique et critères de vérification.',
    output:'Contraintes candidates traçables et journal d’ambiguïtés, prêts pour discussion et validation indépendante.',
    relationships:'Alimente REG Prevent et le travail de spécification REG+ ; ne décide pas de l’admission formelle.',
    maturity:'Instrument exploratoire décrit par REG v0.1 ; version publique exécutable et validation client non confirmées.',
    limits:'La traduction ou l’appariement lexical ne vaut ni résolution normative, ni admission, ni règle appliquée en production.',
    next:'Choisir une exigence difficile et examiner sa traduction proposée avec ses autorités métier et techniques.',
    nextHref:'/contact/',nextLabel:'Parler d’une exigence',related:['prevent','technical','discovery','diagnostic'],
    sources:[{label:'Working Draft REG v0.1',href:'/publications/reg-v0.1/'}]
  },
  gov:{
    id:'gov',kind:'product',title:'TENIR-Gov v5.7.7',tagline:'Avant qu’un agent agisse, examiner ce qui l’y autorise.',
    status:'Logiciel open source publié · bêta · mono-hôte borné',
    pain:'Un agent peut envoyer une instruction, modifier une donnée ou engager une ressource. Il faut contrôler son autorité, les doublons et la reprise si le résultat reste incertain.',
    when:'Lorsqu’une équipe technique prépare une action d’agent sur un système externe et peut vérifier les conditions précises de son déploiement.',
    examines:'Adjudication d’exécution, réservation ONCE, HOLD, dispatch gouverné, preuves de décision et rapprochement des résultats.',
    inputs:'Contrat d’action, règles/profils versionnés, identité et autorité, clé d’idempotence, fournisseur externe et manifeste du déploiement.',
    output:'Décisions et traces locales bornées, états de réservation/reprise et éléments de rapprochement ; pas une preuve automatique d’effet fournisseur.',
    relationships:'Route technique indépendante. Peut implémenter certains contrôles issus de Prevent ; Prepare peut qualifier ses traces ; conformance décrit les garanties limitées.',
    maturity:'Version 5.7.7 publiée sur PyPI le 16 décembre 2026, tag v5.7.7 ; bêta. Release technique mono-hôte à garanties bornées, non qualifiée REG. Périmètre mono-hôte selon manifeste vérifié et registre durable. Déploiement client non démontré.',
    limits:'Mesure REG du 13 décembre 2026 incomplète, sans qualification. Aucune tolérance C3 multi-hôte revendiquée ; Raft multi-hôte de production bloqué (FM-20). Pas de garantie exactly-once de l’effet externe ni certification.',
    next:'Lire le tag et le contrat de déploiement ; discuter un essai mono-hôte borné, avec responsable technique identifié.',
    nextHref:'https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7',nextLabel:'Examiner la version 5.7.7',related:['control-tower','technical','prepare','diagnostic'],
    sources:[{label:'Tag v5.7.7',href:'https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7'},{label:'Paquet PyPI 5.7.7',href:'https://pypi.org/project/tenir-governance/5.7.7/'},{label:'README source',href:'https://github.com/skiredj-prog/tenir_governance'},{label:'Statut du site',href:'/statut/'}]
  },
  'reg-arch':{
    id:'reg-arch',kind:'foundation',title:'REG-ARCH',tagline:'Exigences, actions, preuves : comment les relier ?',
    status:'Fondation d’architecture · spécification de travail',
    pain:'Les exigences, les actions et les pièces de preuve évoluent séparément. Leurs liens, les responsabilités et les conditions de passage deviennent difficiles à suivre.',
    when:'Quand des architectes doivent relier les affirmations, les actions et leur représentation — Claim, Action et Representation.',
    examines:'Objets, transitions, gates et relations entre les trois lanes Claim / Action / Representation.',
    inputs:'Exigences, états d’action, sources de preuves, responsabilités et hypothèses de liaison.',
    output:'Cartographie conceptuelle, transitions typées, points de contrôle à confronter à une spécification versionnée.',
    relationships:'Fondation de cohérence pour Prevent, Prepare, TENIR-Gov et les expériences ; pas une nouvelle offre.',
    maturity:'Référence REG-ARCH v0.4 signalée dans les artefacts du projet ; version normative publique et approbation formelle non vérifiées.',
    limits:'Une architecture présentée n’est ni une implémentation, ni un test réussi, ni une norme adoptée.',
    next:'Examiner le dessin illustratif puis demander la spécification et la version pertinentes avant toute décision technique.',
    nextHref:'/architecture/',nextLabel:'Lire l’architecture publiée',related:['technical','experiences','prevent','prepare'],
    sources:[{label:'Architecture illustrative',href:'/architecture/'},{label:'REG v0.1',href:'/publications/reg-v0.1/'}]
  },
  technical:{
    id:'technical',kind:'foundation',title:'REG+ et RFC · contrats et fondations',tagline:'À quelles conditions une garantie tient-elle ?',
    status:'Fondations documentaires REG+ / RFC · statut distinct du logiciel Conformance',
    pain:'Une garantie annoncée ne dit pas encore dans quelle configuration elle tient, ni quels tests permettent de la vérifier.',
    when:'Pour vérifier un invariant, un profil, un test ou les conditions de déploiement dont dépend une garantie.',
    examines:'RFC-0 à RFC-7, profils REG+, compatibilité de configurations, contrats de preuve et tests de conformité limités.',
    inputs:'Version du contrat, hypothèses, source/commit de l’implémentation, manifeste, jeux de tests et preuves disponibles.',
    output:'Références, profils candidats, résultats de vérification attribués et limites non résolues.',
    relationships:'Fonde Translation, Mediation, REG-ARCH et TENIR-Gov ; l’outil publié REG Conformance v0.7.1 possède une fiche distincte.',
    maturity:'Dépôts publics en évolution. Catalogue signalant 144 configurations dont 42 admissibles structurellement ; cela ne prouve aucune garantie effective.',
    limits:'Admissibilité structurelle ≠ conformité effective ; tests laboratoire ≠ certification ; dépendance au manifeste de déploiement.',
    next:'Vérifier les versions des RFC, profils et tests avant de conclure sur une implémentation particulière.',
    nextHref:'/standard/',nextLabel:'Lire les RFC et le standard',related:['conformance','gov','reg-arch','mediation'],
    sources:[{label:'reg-conformance',href:'https://github.com/skiredj-prog/reg-conformance'},{label:'Site conformance',href:'/conformance/'},{label:'Standard REG',href:'/standard/'}]
  },
  'reg-demo':{
    id:'reg-demo',kind:'demo',title:'REG Alignment Module · Démonstrateur interactif',tagline:'Une action autorisée. Un résultat incertain. Que peut-on réellement établir ?',
    status:'Prototype non officiel v0.1.0 · démo web publiée · fournisseur simulé',
    pain:'Les équipes confondent facilement autorisation, envoi, résultat et preuve. REG Alignment Module rend ces distinctions manipulables dans un cas borné.',
    when:'Pendant une semaine Leap Readiness, pour animer un atelier technique ou préparer une restitution à partir d’un incident UNKNOWN.',
    examines:'Quatre situations : autorisation, blocage, attente et issue inconnue. Le participant suit la décision, les compteurs, la trace et les sources sans déclencher de nouvel envoi.',
    inputs:'Un parcours local, des scénarios fictifs et un dossier de preuves embarqué. Aucun compte, fournisseur ou système de production n’est connecté.',
    output:'Une lecture commune des faits établis, des inconnues et du prochain contrôle à préparer ; le configurateur et les fichiers de preuve servent de supports à l’examen.',
    relationships:'Instrument de l’offre Leap Readiness, entre le cadrage et la restitution. Distinct du prototype mobile de délégation et du moteur TENIR-Gov.',
    maturity:'Version web hébergée pour consultation et atelier ; kit de consultation hors ligne distinct, non publié. Tests techniques présents ; validation indépendante et sessions utilisateurs restent à organiser.',
    limits:'Ne prouve ni conformité, ni certification, ni protection juridique, ni exécution réelle. Les traces locales ne constituent pas une preuve indépendante de production.',
    next:'Utiliser REG Alignment Module pendant un examen cadré, puis convertir les inconnues en points de contrôle sourcés.',
    nextHref:'https://tenirlabs.cc/tenir-reg-demo/index.html',nextLabel:'Ouvrir REG Alignment Module en ligne',related:['diagnostic','experiences','reg-arch','technical'],
    sources:[{label:'Offre Leap Readiness',href:'/offre/'},{label:'Référence interne REG Alignment Module',href:'https://github.com/skiredj-prog/tenir-reg-demo'}]
  },
  experiences:{
    id:'experiences',kind:'demo',title:'Expériences TENIR Labs',tagline:'Voir une situation se dérouler, puis explorer ce qui change.',
    status:'Expériences bornées · états de test distincts',
    pain:'La décision, la reprise et la preuve restent abstraites tant qu’on ne voit pas ce qui se passe dans une situation concrète.',
    when:'Pour découvrir une idée, l’explorer en atelier ou préparer une conversation technique à partir d’un exemple.',
    examines:'Decision Readiness, Execution Timeline, REG Lifecycle Module ; scénarios, transitions et limites rendus inspectables.',
    inputs:'Cas simulés et hypothèses explicites ; aucune donnée de production nécessaire.',
    output:'Parcours pédagogique, trace fictive et question à ramener à des sources ou à un pilote.',
    relationships:'Introduit Prevent, Prepare, REG-ARCH ou TENIR-Gov selon le scénario ; la Control Tower en est une expérience distincte.',
    maturity:'Artefacts de projet en développement et en test ; équivalence des versions publiques et déploiement des trois expériences non établis. Le REG Lifecycle Module est visible sur la fiche REG-ARCH, comme démonstration de conception.',
    limits:'Une simulation n’est ni un résultat de production, ni une validation de contrat, ni une certification.',
    next:'Explorer une expérience déjà publiée sur le site, puis choisir un problème réel à examiner.',
    nextHref:'/architecture/demo/',nextLabel:'Ouvrir la démo en six scènes',related:['control-tower','reg-arch','gov','diagnostic'],
    sources:[{label:'Démonstration existante',href:'/architecture/demo/'},{label:'Architecture interactive existante',href:'/architecture/interactive/'}]
  },
  'control-tower':{
    id:'control-tower',kind:'demo',title:'REG — Autonomy Control Tower v1.0',tagline:'Un agent propose une action. Que se passe-t-il ensuite ?',
    status:'Simulation interactive fournie · noyau non connecté',
    pain:'L’agent a proposé une action. A-t-elle été autorisée, envoyée, réalisée ? Une trace ne répond pas forcément à toutes ces questions.',
    when:'Pour explorer les mécanismes avec une simulation, avant Leap Readiness ou une discussion technique.',
    examines:'Quatre histoires : autorité manquante, action autorisée, confirmation perdue, tentative en double. Progression pas-à-pas, trace et dossier fictifs.',
    inputs:'Simple choix d’un scénario et rythme de lecture. Données fictives uniquement ; aucun compte ni réseau requis pour la simulation.',
    output:'Chronologie synthétique inspectable, lecture métier/risque/ingénierie et export JSON de scénario fictif.',
    relationships:'Expérience pédagogique associée à REG-ARCH ; mène à Leap Readiness ou à la documentation TENIR-Gov sans prétendre être son interface d’exécution.',
    maturity:'HTML v1.0 autonome reçu et reproduit dans cette branche de préparation. Interface anglaise ; récit d’accompagnement en français ici. Tests humains et validation d’intégration requis.',
    limits:'Ne contacte pas TENIR-Gov, ne démontre ni règlement fournisseur ni ledger vérifié, ni conformité ni protection juridique. Création d’Écart structurel encore provisoire (D-02).',
    next:'Choisir un scénario, commencer manuellement, puis lire les limites. Poursuivre avec une question réelle ou le code publié.',
    nextHref:'#control-tower-experience',nextLabel:'Choisir un scénario',related:['gov','diagnostic','experiences','reg-arch'],
    sources:[{label:'REG-ARCH · architecture illustrative',href:'/architecture/'},{label:'Code TENIR-Gov',href:'https://github.com/skiredj-prog/tenir_governance'}]
  }
},
en: {
  diagnostic:{
    id:'diagnostic',kind:'service',title:'Leap Readiness',tagline:'Know where you stand, on evidence, before you let an agent do more.',
    status:'Workflow maturity · One week',
    pain:'Leadership expects one thing, the system does another, and no one can show on evidence where the gap lies.',
    when:'Before giving an agent more autonomy, before going to production, or when a committee has to approve.',
    examines:'One decision or one flow, read across seven levels: business strategy, AI ambition, organization, process, infrastructure, value and assurance.',
    inputs:'Documents, exports and interviews: scoping, sponsor, a workshop with the people who run the system. No production access.',
    output:'The gap map with the demonstrated maturity tier, the plan to reach the next tier, projections in three scenarios and a one-page leadership note.',
    relationships:'The method is REG (Prevent, Prepare). TENIR-Gov can be one of the means in the plan, from tier 2 onwards.',
    maturity:'Offer defined on 17 November 2026. No engagement results are published yet.',
    limits:'Not a certification, legal opinion or compliance opinion. No production access.',
    next:'Describe the scope and the decision to be made; scoping sets the mode and the documents.',
    nextHref:'/en/contact/',nextLabel:'Describe your scope',related:['prevent','prepare','gov'],
    sources:[{label:'The offer',href:'/en/offer/'}]
  },
  'audit-flash': {
    id:'audit-flash',kind:'service',title:'Audit Flash',
    tagline:'Who can stop an action and authorize a restart?',
    status:'Human control · Two weeks',
    pain:'An agent might retry an action before anyone knows the original outcome.',
    when:'To test whether your team can intervene.',
    examines:'Human approval, interruption, state checks and restart.',
    inputs:'Agreed workflow, authorized operator, isolated environment, synthetic data and logs.',
    output:'Scenarios, available evidence, gaps, untested items and prioritized fixes.',
    relationships:'Can be booked independently of Leap Readiness.',
    maturity:'Scope and fixed quote agreed before testing.',
    limits:'No live actions, certification or production guarantee.',
    next:'Describe the workflow and available test access.',
    nextHref:'/en/contact/',nextLabel:'Request a quote',related:['diagnostic'],
    sources:[{label:'Audit Flash',href:'/en/audit-flash/'}]
  },
  prevent:{
    id:'prevent',kind:'product',title:'REG Prevent',tagline:'A requirement to apply. What needs to be checked?',
    status:'Working Draft v0.1 · bounded pilot approach',
    pain:'The text exists. What it means for systems, decisions and controls still needs clarification.',
    when:'During design, after a rule changes or when reviewing the controls around an important action.',
    examines:'Requirements → authority, reversibility, duplicate actions and uncertain effects → candidate controls.',
    inputs:'Versioned policies/requirements, business context, action scope, responsible authorities and assumptions.',
    output:'Candidate control map, critical assumptions, risk questions and proposed REG Prevention Brief.',
    relationships:'Can start from Translation or original documents; complementary to Prepare, never a compulsory stage.',
    maturity:'REG v0.1 public working draft; bounded pilot workflow under development and testing, not a production-grade product.',
    limits:'Candidate controls are not formally admitted properties, regulatory findings or execution permissions.',
    next:'Review a real requirement with an accountable owner and test candidate controls within an agreed scope.',
    nextHref:'/en/contact/',nextLabel:'Discuss a Prevent pilot',related:['translation','prepare','diagnostic','technical'],
    sources:[{label:'REG v0.1 specification',href:'/en/publications/reg-v0.1/'},{label:'Current REG overview',href:'/en/products-and-services/'}]
  },
  prepare:{
    id:'prepare',kind:'product',title:'REG Prepare',tagline:'What can we actually demonstrate?',
    status:'Working Draft v0.1 · bounded pilot approach',
    pain:'A control is reported and a procedure is described. What actually exists, and what has been checked?',
    when:'Before a review, launch or audit, after an incident, or when a decision depends on evidence that needs to be found.',
    examines:'Responsibilities, sources, dates, logs, tests, possible coverage and verification gaps.',
    inputs:'Defined question, system scope, control owners, requirements, available records and provenance.',
    output:'Evidence Readiness Pack, qualified claim matrix, unknowns and verification plan.',
    relationships:'Independent or alongside Prevent; TENIR-Gov traces are inputs only after their provenance and limits are assessed.',
    maturity:'Working-draft approach with pilot validation still to be demonstrated.',
    limits:'A record, file or hash alone does not prove the truth of a claim, an external effect or compliance.',
    next:'Select one claim and identify which records can actually support it.',
    nextHref:'/en/contact/',nextLabel:'Discuss the available records',related:['prevent','diagnostic','gov','technical'],
    sources:[{label:'REG v0.1 specification',href:'/en/publications/reg-v0.1/'},{label:'Simulated case example (earlier format)',href:'/en/offer/example/'}]
  },
  explorer:{
    id:'explorer',kind:'product',title:'REG Explorer v0.2',
    tagline:'Explore assumptions and boundaries before making an architecture decision.',
    status:'v0.2 prototype · READY WITH CONDITIONS · final browser test pending',
    pain:'Control conditions and dependencies are scattered across requirements, architecture and untested assumptions.',
    when:'When a team needs to explore governance boundaries and make technical questions testable.',
    examines:'Bounded exploratory views and conditional journeys. Reported P1 fixes do not establish production fitness.',
    inputs:'Explicitly bounded context and assumptions; no customer system access is implied.',
    output:'Dependency exploration and verification questions; public release remains gated by final browser acceptance.',
    relationships:'Distinct from REG Discovery (assumption catalogue) and REG Mediation (PREVENT/PREPARE proposals).',
    maturity:'Reported P1 fixes integrated in v0.2. READY WITH CONDITIONS pending final browser test; no approved public runnable link.',
    limits:'Not production execution or demonstrated compliance; no publicly qualified interactive URL in the site registry.',
    next:'Review bounded prototype scope and final browser results before public launch.',
    nextHref:'/en/contact/',nextLabel:'Request an Explorer walkthrough',related:['discovery','mediation','prevent','technical'],
    sources:[{label:'REG working-draft context',href:'/en/publications/reg-v0.1/'}]
  },
  mediation:{
    id:'mediation',kind:'product',title:'REG Mediation',
    tagline:'Propose PREVENT / PREPARE responses without presenting proposals as admissions.',
    status:'Experimental prototype · proposals not admitted',
    pain:'Business intent can generate several candidate controls without establishing their completeness or authoritative admission.',
    when:'Comparing interpretations before formal review of candidate constraints.',
    examines:'PREVENT/PREPARE proposals, applicability assumptions, completeness gaps and missing evidence.',
    inputs:'Versioned intention, sources, scope and accountable authority for resolving ambiguities.',
    output:'Traceable proposed controls pending qualification; no automatically admitted properties.',
    relationships:'Distinct from Translation Studio (candidate translation), Discovery (hypotheses) and REG+ (formal resolution/admission).',
    maturity:'Experimental prototype. Evidence of real completeness and qualification of the admission boundary not established.',
    limits:'Not a demonstrated normative-resolution engine, admitted profile or permission to execute.',
    next:'Review one proposed response and its proof obligations before possible admission.',
    nextHref:'/en/contact/',nextLabel:'Discuss a proposed control',related:['translation','prevent','prepare','technical'],
    sources:[{label:'REG working draft',href:'/en/publications/reg-v0.1/'}]
  },
  conformance:{
    id:'conformance',kind:'product',title:'REG Conformance v0.7.1',
    tagline:'Test one bounded execution-governance profile against reproducible contracts.',
    status:'Open-source suite · tag v0.7.1 · no certification',
    pain:'A compliance claim requires a specific test contract, deployment profile and attributable evidence.',
    when:'Putting one exact version of a runtime through the suite and reading what passes, what fails and what is not tested.',
    examines:'Conformance harness, profile manifest and test records.',
    inputs:'Exact version/commit, matching profile, loopback environment, signed artifacts and appropriate trust anchor.',
    output:'Results tied to one version and one commit: passes, failures and untested points. Never a certification.',
    relationships:'Independent qualification tool complementing REG+ RFCs and TENIR-Gov; not physical multi-host deployment certification.',
    maturity:'Current version: tag v0.7.1 of November 25, 2026, with no GitHub release. The latest GitHub release is v0.6.1 of October 21, 2026: its 46/46 PASS result covers TENIR-Gov v5.6.1 on a single-host loopback Raft cluster, not later versions.',
    limits:'No C3 guarantee, no physical multi-host cluster, no regulatory certification. Cryptographic signature does not establish independent trust by itself.',
    next:'Read the test vectors and the manifest before quoting a result.',
    nextHref:'https://github.com/skiredj-prog/reg-conformance/releases/tag/v0.7.1',nextLabel:'View the v0.7.1 tag',related:['technical','gov','reg-arch','prepare'],
    sources:[{label:'REG Conformance v0.7.1 tag',href:'https://github.com/skiredj-prog/reg-conformance/releases/tag/v0.7.1'},{label:'REG Conformance v0.6.1 release · 46/46 result',href:'https://github.com/skiredj-prog/reg-conformance/releases/tag/v0.6.1'},{label:'Source and tests',href:'https://github.com/skiredj-prog/reg-conformance'},{label:'Conformance status',href:'/en/conformance/'}]
  },
  discovery:{
    id:'discovery',kind:'product',title:'REG Discovery',tagline:'Could an important assumption be missing?',
    status:'Experimental deterministic engine · Working Draft · draft site PR #13',
    pain:'The texts and controls seem to cover the subject. Some assumptions about system behavior may still be unexamined.',
    when:'At the start of a review, when a requirement seems obvious or when preparing questions to verify.',
    examines:'A bounded catalogue of selected frameworks and candidate questions, not an unrestricted audit of a client system.',
    inputs:'Selected framework cards and context assumptions, no operational client telemetry for the preview.',
    output:'Bounded assumption catalogue, deterministic exploration and printable report; five source cards and 31 combinations described in the draft web PR.',
    relationships:'Can inform Prevent or Leap Readiness; distinct from X-Ray, Translation and the mobile scheduling demo.',
    maturity:'Experimental engine/report described; web integration PR #13 remains Draft and public runnable release is not established.',
    limits:'No implementation audit, legal finding, certification, free-text system analysis or runtime enforcement.',
    next:'Read the exploratory brief or request a private walkthrough while the integration remains gated.',
    nextHref:'/en/contact/',nextLabel:'Request a walkthrough',related:['prevent','translation','xray','diagnostic'],
    sources:[{label:'Draft PR #13',href:'https://github.com/skiredj-prog/skiredj-prog.github.io/pull/13'},{label:'REG v0.1',href:'/en/publications/reg-v0.1/'}]
  },
  xray:{
    id:'xray',kind:'product',title:'AI Exposure X-Ray',tagline:'Is AI already part of the everyday tools?',
    status:'X-Ray v0.2 prototype · not published · not production-qualified',
    pain:'An AI feature can arrive in a familiar tool before its uses, affected data and influence on decisions have been recorded.',
    when:'When preparing an inventory of AI uses, an AI policy or the scope of a Leap Readiness week.',
    examines:'Reported AI use, possible exposure, owners and unknown safeguards.',
    inputs:'Attributed interviews/surveys, tool inventory, processes, system owners and known unknowns.',
    output:'Exploratory exposure view and prioritized verification questions.',
    relationships:'Can frame Leap Readiness or Prevent/Prepare; not the same as REG Discovery.',
    maturity:'Unpublished v0.2 prototype; the public page contains editorial examples, not a connected prototype. Source revision and runtime deployment remain unverified.',
    limits:'Self-reports do not prove actual use or its absence, compliance or control coverage.',
    next:'Select one process, then verify reported exposure against independent sources.',
    nextHref:'/en/contact/',nextLabel:'Discuss a process to examine',related:['diagnostic','discovery','prevent','prepare'],
    sources:[{label:'REG v0.1 framing',href:'/en/publications/reg-v0.1/'}]
  },
  translation:{
    id:'translation',kind:'product',title:'REG Translation Studio',tagline:'Understand a requirement and make it testable.',
    status:'Exploratory prototype · preparing internal testing',
    pain:'A rule can be easy to read and difficult to turn into conditions a system can test.',
    when:'When a requirement is ambiguous or needs to be testable, while keeping proposed interpretation separate from validation.',
    examines:'Normative source, possible meaning, applicability assumptions, candidate constraints and validation gaps.',
    inputs:'Versioned requirements, provenance, authority scope, domain and system context.',
    output:'Traceable candidate constraints and ambiguity log for qualified review.',
    relationships:'Supports Prevent and REG+ specification; does not decide formal admission.',
    maturity:'Exploratory instrument in the REG v0.1 working draft; public executable build and client validation not confirmed.',
    limits:'Translation and lexical matching do not establish normative resolution, admission or production policy.',
    next:'Bring one difficult requirement to a qualified domain and engineering review.',
    nextHref:'/en/contact/',nextLabel:'Discuss a requirement',related:['prevent','technical','discovery','diagnostic'],
    sources:[{label:'REG v0.1 working draft',href:'/en/publications/reg-v0.1/'}]
  },
  gov:{
    id:'gov',kind:'product',title:'TENIR-Gov v5.7.7',tagline:'Before an agent acts, examine what authorizes it.',
    status:'Released open-source beta · bounded single-host',
    pain:'An agent can send an instruction, change data or commit a resource. Its authority, duplicate attempts and recovery need controls when the outcome is uncertain.',
    when:'When a technical team prepares an agent action on an external system and can verify the specific deployment conditions.',
    examines:'Execution admission, ONCE reservation, HOLD, mediated dispatch, decision trace and reconciliation.',
    inputs:'Action schema, versioned profile, identity/authority, idempotency keys, external-provider contract and verified deployment manifest.',
    output:'Scoped local decisions, reservations and reconciliation records—not automatic proof of external provider effects.',
    relationships:'Independent technical route. May embody eligible Prevent controls; Prepare may assess evidence; conformance specifies bounded guarantees.',
    maturity:'Version 5.7.7 published on PyPI on 16 December 2026, tag v5.7.7; beta. Single-host technical release with bounded guarantees, not REG-qualified. Customer production deployment not demonstrated.',
    limits:'REG measurement of 13 December 2026 incomplete, no qualification. No multi-host C3 claim; production multi-host Raft blocked (FM-20). No external exactly-once effect or independent certification.',
    next:'Inspect release source and manifest requirements; scope a separate, authorized single-host pilot.',
    nextHref:'https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7',nextLabel:'Inspect version 5.7.7',related:['control-tower','technical','prepare','diagnostic'],
    sources:[{label:'Tag v5.7.7',href:'https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7'},{label:'PyPI package 5.7.7',href:'https://pypi.org/project/tenir-governance/5.7.7/'},{label:'Runtime source',href:'https://github.com/skiredj-prog/tenir_governance'},{label:'Status',href:'/en/status/'}]
  },
  'reg-arch':{
    id:'reg-arch',kind:'foundation',title:'REG-ARCH',tagline:'Requirements, actions and evidence: how do they connect?',
    status:'Architecture foundation · working specification',
    pain:'Requirements, actions and evidence evolve separately. Their links, responsibilities and conditions for moving between states become difficult to follow.',
    when:'When architects need to connect claims, actions and their representation across Claim, Action and Representation.',
    examines:'Objects, transitions, gates and bindings across Claim / Action / Representation lanes.',
    inputs:'Requirements, action/effect states, representation artifacts, responsibilities and assumptions.',
    output:'Conceptual map and typed transition model to compare with versioned source specifications.',
    relationships:'Connects Prevent, Prepare, TENIR-Gov and explanatory experiences; not an additional client offer.',
    maturity:'REG-ARCH v0.4 referenced in project artifacts; authoritative public version and ratification not verified.',
    limits:'An architecture diagram is not an implementation, a successful test or an adopted standard.',
    next:'Inspect illustrative architecture, then verify the appropriate versioned specification with a qualified owner.',
    nextHref:'/en/architecture/',nextLabel:'Read the published architecture',related:['technical','experiences','prevent','prepare'],
    sources:[{label:'Illustrative architecture',href:'/en/architecture/'},{label:'REG v0.1',href:'/en/publications/reg-v0.1/'}]
  },
  technical:{
    id:'technical',kind:'foundation',title:'REG+ & RFCs · Contracts and foundations',tagline:'Under which conditions does a guarantee hold?',
    status:'REG+ / RFC reference foundations · distinct from released Conformance tool',
    pain:'A stated guarantee does not yet tell us which configuration supports it or which tests can verify it.',
    when:'When checking an invariant, profile, test or the deployment conditions a guarantee depends on.',
    examines:'RFC-0 to RFC-7, REG+ profiles, configuration compatibility, evidence contracts and scoped tests.',
    inputs:'Versioned contract, assumptions/profile, implementation commit, manifest and applicable test evidence.',
    output:'Specification and candidate profiles, attributable test outcomes and known gaps.',
    relationships:'Supports Translation, Mediation, REG-ARCH and TENIR-Gov; released REG Conformance v0.7.1 has a separate product profile.',
    maturity:'Public active repositories; catalogue reports 144 configurations, 42 structurally admissible—not demonstrated effective guarantees.',
    limits:'Structural admissibility is not effective conformance; lab tests are not certification; deployments require manifests.',
    next:'Inspect versioned RFCs, profiles and test artifacts before drawing a conclusion.',
    nextHref:'/en/standard/',nextLabel:'Read the REG standard',related:['conformance','gov','reg-arch','mediation'],
    sources:[{label:'reg-conformance',href:'https://github.com/skiredj-prog/reg-conformance'},{label:'Conformance page',href:'/en/conformance/'},{label:'REG standard',href:'/en/standard/'}]
  },
  'reg-demo':{
    id:'reg-demo',kind:'demo',title:'REG Alignment Module · Interactive Demonstrator',tagline:'An authorised action. An uncertain outcome. What can actually be established?',
    status:'Unofficial v0.1.0 prototype · public web demo · simulated provider',
    pain:'Teams can easily conflate authorization, dispatch, outcome and evidence. REG Alignment Module makes those distinctions inspectable in a bounded case.',
    when:'During a Leap Readiness week, to facilitate a technical workshop or prepare a readout from an UNKNOWN incident.',
    examines:'Four situations: authorization, block, hold and unknown outcome. Participants follow the decision, counters, trace and sources without triggering a new dispatch.',
    inputs:'A local walkthrough, fictional scenarios and an embedded evidence dossier. No account, provider or production system is connected.',
    output:'A shared reading of established facts, unknowns and the next control to prepare; the configurator and evidence files support the review.',
    relationships:'Instrument of the Leap Readiness offer, between scoping and readout. Distinct from the mobile delegation prototype and the TENIR-Gov engine.',
    maturity:'Hosted web version for consultation and workshops; the separate offline consultation kit is not released. Technical tests exist; independent validation and user sessions remain open.',
    limits:'It proves neither compliance, certification, legal protection nor real execution. Local traces are not independent production evidence.',
    next:'Use REG Alignment Module during a scoped review, then turn unknowns into sourced control points.',
    nextHref:'https://tenirlabs.cc/tenir-reg-demo/index.html',nextLabel:'Open REG Alignment Module online',related:['diagnostic','experiences','reg-arch','technical'],
    sources:[{label:'Leap Readiness offer',href:'/en/offer/'},{label:'REG Alignment Module internal reference',href:'https://github.com/skiredj-prog/tenir-reg-demo'}]
  },
  experiences:{
    id:'experiences',kind:'demo',title:'TENIR Labs Experiences',tagline:'Watch a situation unfold, then explore what changes.',
    status:'Developing and tested bounded experiences',
    pain:'Decisions, recovery and evidence remain abstract until a concrete situation makes them visible.',
    when:'To discover an idea, explore it in a workshop or prepare a technical conversation around an example.',
    examines:'Decision Readiness, Execution Timeline and REG Lifecycle Module: scenarios, transitions and limits.',
    inputs:'Explicit, generally fictional scenario assumptions; no production integration.',
    output:'Educational walkthrough, synthetic trace and a focused question to verify elsewhere.',
    relationships:'Illustrates Prevent, Prepare, REG-ARCH or TENIR-Gov; Control Tower is a distinct illustrative experience.',
    maturity:'Project artifacts in development/testing; public-source revisions and deployment of the three named experiences unverified. The REG Lifecycle Module is visible on the REG-ARCH profile, as a design demonstration.',
    limits:'No operating-system result, effective conformance demonstration or certification follows from a simulation.',
    next:'Explore an existing public illustrative demo, then inspect source or discuss a real bounded case.',
    nextHref:'/en/architecture/demo/',nextLabel:'Open the six-scene demo',related:['control-tower','reg-arch','gov','diagnostic'],
    sources:[{label:'Existing control-plane demo',href:'/en/architecture/demo/'},{label:'Existing architecture walkthrough',href:'/en/architecture/interactive/'}]
  },
  'control-tower':{
    id:'control-tower',kind:'demo',title:'REG — Autonomy Control Tower v1.0',tagline:'An agent proposes an action. What happens next?',
    status:'Self-contained interactive simulation · no live kernel',
    pain:'The agent proposed an action. Was it authorized, sent or completed? A record may not answer every question.',
    when:'To explore the mechanisms in a simulation before Leap Readiness or a technical discussion.',
    examines:'Four stories: missing authority, authorized action, lost confirmation and a duplicate attempt. Guided trace and fictional dossier.',
    inputs:'Scenario and pace selection only. Fictional data; no login or live-system request.',
    output:'Inspectable synthetic chronology, executive/risk/engineering perspectives and fictional JSON dossier.',
    relationships:'REG-ARCH educational experience. Connects to Leap Readiness or TENIR-Gov documentation; not TENIR-Gov runtime UI.',
    maturity:'Standalone v1.0 HTML supplied and staged in this branch. English interactive labels; FR surrounding explanation. Human and embedding checks required.',
    limits:'No live governor, verified cryptographic ledger, provider settlement, regulatory certification or liability protection. Structural Écart creation remains provisional (D-02).',
    next:'Choose a scenario and start manually. Read its limits, then inspect a real question or the published code.',
    nextHref:'#control-tower-experience',nextLabel:'Choose a scenario',related:['gov','diagnostic','experiences','reg-arch'],
    sources:[{label:'REG-ARCH architecture',href:'/en/architecture/'},{label:'TENIR-Gov source',href:'https://github.com/skiredj-prog/tenir_governance'}]
  }
}
};
// Status shown on the Products hub: the full status minus release gates (pending tests, PR numbers,
// readiness verdicts, test counts), which stay on each profile. Scope limits such as
// "single-host", "beta" or "not production-qualified" are kept.
const releaseGate = /READY WITH CONDITIONS|test navigateur|browser test|tests? internes? à préparer|preparing internal testing|\bPR #\d+|\d+\/\d+ PASS/i;
export const hubStatus = (status: string) => status.split(' · ').filter((part) => !releaseGate.test(part)).join(' · ');

// The asset registry checks that both languages have matching kinds.
export const profileIds = portfolioOrder.filter(id => portfolio.fr[id].kind !== 'service');

export const portfolioHubs = {
 fr:{
  products:{title:'Des réponses pour des situations différentes',kicker:'TENIR Labs · Produits',description:'Des offres pour comprendre ce qui se passe, préparer une décision ou vérifier ce qui a vraiment été fait.',lede:'Un usage IA apparaît, une règle change ou une action devient incertaine : commencez par la situation qui ressemble à la vôtre.',opening:'Commencez par ce qui vous arrive.',intro:'Chaque offre est présentée simplement : le problème auquel elle répond, ce qu’elle produit et ce qu’elle ne prétend pas faire. La matrice 2×2 en bas de page sert de résumé.',keys:['prevent','prepare','explorer','discovery','mediation','xray','translation','gov','conformance','reg-arch','technical'],linkLabel:'Voir la fiche',spotlight:'Vous n’avez pas besoin de connaître le bon nom. Décrivez d’abord ce qui s’est passé ou ce que vous préparez.'},
  services:{title:'Services et accompagnement',kicker:'TENIR Labs · Services',description:'Comparer Leap Readiness et Audit Flash et choisir son point de départ.',lede:'Une situation à comprendre ensemble, des constats reliés à leurs sources et une prochaine décision à préparer.',opening:'Faisons le point sur une situation.',intro:'Leap Readiness établit la maturité d’un flux. Audit Flash teste les contrôles humains hors production.',keys:['diagnostic','prevent','prepare','gov'],linkLabel:'Voir la démarche',spotlight:'Quelques lignes suffisent pour le premier contact. Les accès et les documents utiles se conviennent ensuite.'},
  demos:{title:'Expériences et démonstrations',kicker:'TENIR Labs · Expériences',description:'Explorer des scénarios simulés, à son rythme.',lede:'Suivre une action, changer de point de vue et voir ce qui reste à vérifier.',opening:'Que se passe-t-il quand le scénario change ?',intro:'Suivez le replay bancaire fictif, puis ouvrez REG Alignment Module pour examiner la configuration et les preuves. La Control Tower propose une exploration générale ; chaque simulation garde ses limites propres.',keys:['control-tower','experiences','reg-demo','gov','reg-arch'],linkLabel:'Voir la fiche',spotlight:'La simulation utilise des données fictives. Vous choisissez quand commencer ; aucun système réel n’est connecté.'}
 },
 en:{
  products:{title:'Answers for different situations',kicker:'TENIR Labs · Products',description:'Offers to understand what is happening, prepare a decision or check what was actually done.',lede:'An AI use appears, a rule changes or an action becomes uncertain: start with the situation that looks like yours.',opening:'Start with what is happening.',intro:'Each offer is presented plainly: the problem it addresses, what it produces and what it does not claim. The 2×2 matrix below is only a summary.',keys:['prevent','prepare','explorer','discovery','mediation','xray','translation','gov','conformance','reg-arch','technical'],linkLabel:'Read the profile',spotlight:'You do not need to know the right name. Start by describing what happened or what you are preparing.'},
  services:{title:'Services & guided work',kicker:'TENIR Labs · Services',description:'Compare Leap Readiness and Audit Flash and choose where to start.',lede:'Examine a situation together, connect findings to their sources and prepare the next decision.',opening:'Let’s make sense of a situation.',intro:'Leap Readiness assesses one workflow. Audit Flash tests human controls outside production.',keys:['diagnostic','prevent','prepare','gov'],linkLabel:'See the approach',spotlight:'A few lines are enough for an initial conversation. Access and useful documents are agreed afterwards.'},
  demos:{title:'Interactive experiences',kicker:'TENIR Labs · Experiences',description:'Explore simulated scenarios at your own pace.',lede:'Follow an action, change perspective and see what still needs verification.',opening:'What happens when the scenario changes?',intro:'Follow the fictional banking replay, then open REG Alignment Module to inspect configuration and evidence. Control Tower offers a general exploration; each simulation keeps its own limits.',keys:['control-tower','experiences','reg-demo','gov','reg-arch'],linkLabel:'Read the profile',spotlight:'The simulation uses fictional data. You choose when to start; no live system is connected.'}
 }
} as const;
