/* TENIR Labs pathway — self-reported guidance, on-device only. No network request or visitor tracking. */
(() => {
  'use strict';
  const root=document.querySelector('[data-pathway-app]');
  if(!root) return;
  const fr=root.dataset.locale==='fr';
  const L=(a,b)=>fr?a:b;
  const O=(v,a,b,sa='',sb='')=>({v,label:L(a,b),sub:L(sa,sb)});
  const Q=(sfr,sen,tfr,ten,options)=>({section:L(sfr,sen),title:L(tfr,ten),options});
  const questions=[
    Q('01 · Votre activité','01 · Your work',"Quel type de tâche souhaitez-vous confier à l'IA ?","What kind of work would you like AI to handle?",[
      O('finance','Paiements et opérations financières','Payments and financial operations','Virements, remboursements, factures','Transfers, refunds, invoices'),
      O('operations','Opérations et approvisionnement','Operations and procurement','Planification, achats, maintenance','Scheduling, purchasing, maintenance'),
      O('customer','Clients et usagers','Customers and service users','Réponses, décisions, traitement des demandes','Responses, decisions, processing requests'),
      O('data','Données et documents','Data and documents','Modification, publication ou suppression','Editing, publishing or deleting data'),
      O('other','Autre ou pas encore défini','Other or not defined yet')
    ]),
    Q('02 · Vos enjeux','02 · Your stakes',"Quelle conséquence vous inquiéterait le plus en cas d'erreur ?","What would concern you most if AI made a mistake?",[
      O('financial','Une perte financière','Financial loss'),
      O('service','Un service interrompu','Disrupted operations'),
      O('customer','Un préjudice pour un client ou un usager','Harm to a customer or service user'),
      O('regulatory','Un problème réglementaire ou juridique','Regulatory or legal exposure'),
      O('trust','Une atteinte à la réputation','Loss of trust or reputation')
    ]),
    Q('03 · Objectif','03 · Purpose',"Le résultat attendu de l'IA est-il clairement défini et mesurable ?","Is the outcome you expect from AI clear and measurable?",[
      O('strong','Oui, avec un objectif et des indicateurs précis','Yes, with a clear goal and metrics'),
      O('partial','En partie : nous avons une idée, mais peu de mesures','Partly: we have a goal, but limited metrics'),
      O('weak','Pas encore : nous explorons les possibilités','Not yet: we are exploring')
    ]),
    Q('04 · Responsabilité','04 · Accountability',"Savez-vous qui est responsable lorsqu'une décision de l'IA tourne mal ?","Do you know who is accountable when an AI decision goes wrong?",[
      O('strong','Oui, une personne est formellement désignée','Yes, someone is formally accountable'),
      O('partial','Oui, mais sans responsabilité clairement documentée','Yes, but it is not formally documented'),
      O('weak',"Pas vraiment, ou plusieurs équipes se renvoient la décision","Not clearly, or several teams share the responsibility")
    ]),
    Q('05 · Limites','05 · Boundaries',"Les actions que l'IA peut et ne peut pas engager sont-elles définies ?","Have you defined what AI may and may not commit?",[
      O('strong','Oui, des règles ont été approuvées','Yes, approved rules are in place'),
      O('partial','Certaines limites existent, mais pas pour tous les cas','Some limits exist, but not for every case'),
      O('weak','Non, ou elles dépendent des personnes','No, or they depend on individual judgment')
    ]),
    Q('06 · Visibilité','06 · Visibility',"Pouvez-vous retrouver ce que votre IA a réellement fait ?","Can you reconstruct what your AI actually did?",[
      O('strong','Oui, ses actions et leurs résultats sont traçables','Yes, actions and outcomes are traceable'),
      O('partial','Partiellement : les informations sont dispersées','Partly: records exist, but are fragmented'),
      O('weak','Non, il manque des traces ou des résultats','No, records or outcomes are missing'),
      O('na','Pas encore : le système n’est pas en service','Not yet: the system is not live')
    ]),
    Q('07 · Contrôle','07 · Control',"Pouvez-vous arrêter une action risquée avant qu'elle ait des conséquences ?","Can you stop a risky action before it has consequences?",[
      O('strong','Oui, un contrôle est intégré et a été vérifié','Yes, an integrated control has been checked'),
      O('partial','Seulement par validation humaine ou sur certains parcours','Only through human approval or for some workflows'),
      O('weak','Non, l’action est généralement exécutée directement','No, actions usually execute directly'),
      O('na','Pas encore : nous préparons le déploiement','Not yet: deployment is still being prepared')
    ]),
    Q('08 · Incident','08 · Failure',"Que se passe-t-il si la réponse d'un service disparaît ou si un outil tombe en panne ?","What happens if a service stops responding or a tool fails?",[
      O('strong','Nous avons testé les scénarios et les reprises','We have tested failure and recovery scenarios'),
      O('partial','Nous avons une procédure, encore peu testée','We have a process, but limited testing'),
      O('weak','Nous ne savons pas vraiment ce qui se produirait','We are not sure what would happen'),
      O('na','Pas encore pertinent à ce stade du projet','Not applicable at the current project stage')
    ]),
    Q('09 · Preuves','09 · Evidence',"Pourriez-vous montrer à un tiers que vos contrôles fonctionnent réellement ?","Could you show an independent reviewer that your controls actually work?",[
      O('strong','Nous disposons de tests et de preuves reliés au système utilisé','We have tests and evidence linked to the deployed system'),
      O('partial','Nous avons des documents ou des journaux, mais des lacunes','We have documents or logs, but gaps remain'),
      O('weak','Non, nous aurions du mal à le démontrer','No, we would struggle to demonstrate it'),
      O('na','Pas encore : les contrôles sont en préparation','Not yet: controls are being prepared')
    ]),
    Q('10 · Évolution','10 · Improvement',"Quand les règles changent, pouvez-vous vérifier que l'IA reste sous contrôle ?","When rules change, can you check that AI remains under control?",[
      O('strong','Oui, les changements sont approuvés, testés et suivis','Yes, changes are approved, tested and monitored'),
      O('partial','Partiellement, avec des vérifications manuelles','Partly, with manual checks'),
      O('weak','Non, ce processus reste à construire','No, we still need a process'),
      O('na','Pas encore : le projet débute','Not yet: the project is just starting')
    ])
  ];
  const DIM=[
    {id:'purpose',name:L('Objectif','Purpose'),keys:[2]},
    {id:'accountability',name:L('Responsabilité','Accountability'),keys:[3]},
    {id:'visibility',name:L('Visibilité','Visibility'),keys:[5]},
    {id:'control',name:L('Contrôle','Control'),keys:[4,6,7]},
    {id:'evidence',name:L('Preuves','Evidence'),keys:[8]},
    {id:'adaptability',name:L('Capacité d’adaptation','Adaptability'),keys:[9]}
  ];
  const steps=[
    {id:'purpose',title:L('Définir ce que le projet doit accomplir','Define the outcome the project must deliver'),desc:L('Écrivez un objectif mesurable pour une action précise et définissez comment savoir si elle a réussi.','Document one measurable outcome for a specific action and how you will know it succeeded.')},
    {id:'accountability',title:L('Nommer la personne qui décide','Name the person who is accountable'),desc:L('Désignez un responsable du parcours, y compris lorsque l’IA se trompe ou que le résultat reste inconnu.','Name an owner for the workflow, including when AI makes a mistake or the outcome is unknown.')},
    {id:'control',title:L('Fixer et tester les limites de l’IA','Set and test the limits of AI actions'),desc:L('Identifiez les actions sensibles, leurs conditions d’approbation et ce qui doit se passer en cas de panne.','Identify sensitive actions, approval rules and what should happen when a system fails.')},
    {id:'visibility',title:L('Rendre les actions traçables','Make actions traceable'),desc:L('Reliez chaque décision importante à sa demande, son exécution et au résultat réellement connu.','Link each important decision to its request, execution and actually known outcome.')},
    {id:'evidence',title:L('Rassembler des preuves utilisables','Build evidence you can use'),desc:L('Associez les tests et journaux aux contrôles et à la version du système réellement concernés.','Tie tests and records to the controls and system version they actually describe.')},
    {id:'adaptability',title:L('Sécuriser les changements','Make changes safely'),desc:L('Prévoyez comment approuver, tester et surveiller les modifications des règles de l’IA.','Define how AI rules will be approved, tested and monitored as they change.')}
  ];
  const maturityStages=[
    {n:0,title:L('Dossier traçable','Traceable dossier'),status:L('Base à documenter','Baseline to document'),desc:L('Relier le périmètre, les versions, les responsabilités et les pièces disponibles.','Connect scope, versions, ownership and available evidence.'),gate:L('Archive, sources et versions rattachables.','Archive, sources and versions can be linked.')},
    {n:1,title:L('Démonstration locale','Local demonstration'),status:L('Point de départ probable','Likely starting point'),desc:L('Montrer le comportement attendu sur des scénarios simulés, sans conclure sur les intégrations réelles.','Show expected behaviour on simulated scenarios without concluding on real integrations.'),gate:L('Captation conforme au scénario et au runbook.','Capture matches the scenario and runbook.')},
    {n:2,title:L('Prototype corrigé','Corrected prototype'),status:L('Prochaine étape probable','Likely next step'),desc:L('Corriger les écarts identifiés et relier les actions aux tests de régression.','Address identified gaps and connect actions to regression tests.'),gate:L('Requête documentée et tests de régression.','Documented request and regression tests.')},
    {n:3,title:L('Intégration contrôlée','Controlled integration'),status:L('À démontrer','To be demonstrated'),desc:L('Tester le canal réel dans un environnement borné : délais, refus, doublons, reprise et état inconnu.','Test the real channel in a bounded environment: delays, refusals, duplicates, recovery and unknown state.'),gate:L('Preuves de bout en bout et limites publiées.','End-to-end evidence and published limits.')},
    {n:4,title:L('Autorité indépendante','Independent authority'),status:L('Cible avancée','Advanced target'),desc:L('Lier la reprise à l’action et à son contexte, puis tester interception, rejeu et auto-approbation.','Link recovery to the action and its context, then test interception, replay and self-approval.'),gate:L('Résistance établie dans un modèle de menace.','Resistance established against a threat model.')},
    {n:5,title:L('Pilote borné','Bounded pilot'),status:L('Décision à prendre','Decision required'),desc:L('Définir périmètre, responsable, critères d’arrêt, surveillance, incidents et retour arrière.','Define scope, owner, stop criteria, monitoring, incidents and rollback.'),gate:L('Décision de pilote ; aucune garantie générale.','Pilot decision; no general guarantee.')}
  ];
  const usageStages=[
    {n:0,title:L('Explorer','Explore'),quote:L('Nous cherchons où l’IA pourrait être utile.','We are exploring where AI could help.'),next:L('Définir un usage borné avant de le tester.','Define a bounded use before testing it.')},
    {n:1,title:L('Expérimenter','Experiment'),quote:L('Nous testons un usage dans un cadre limité.','We are testing a use in a limited setting.'),next:L('Distinguer ce que les essais montrent de ce qu’ils ne montrent pas.','Separate what the tests show from what they do not show.')},
    {n:2,title:L('Déléguer','Delegate'),quote:L('L’IA commence à agir sur nos outils ou processus.','AI begins to act on our tools or processes.'),next:L('Vérifier l’autorité et les limites de chaque action.','Verify the authority and limits of each action.')},
    {n:3,title:L('Maîtriser','Control'),quote:L('Nous devons pouvoir limiter, suspendre et reprendre.','We must be able to limit, suspend and resume.'),next:L('Mettre les contrôles à l’épreuve des situations difficiles.','Stress-test controls against difficult situations.')},
    {n:4,title:L('Étayer et réévaluer','Evidence and reassess'),quote:L('Nous devons expliquer ce qui fonctionne et sous quelles conditions.','We must explain what works and under which conditions.'),next:L('Maintenir des preuves valables malgré les changements.','Keep evidence valid as things change.')}
  ];
  const textStatus={
    strong:L('Structuré (déclaré)','Structured (reported)'),
    partial:L('Partiel','Partial'),
    weak:L('À clarifier','Needs work'),
    na:L('À préparer','Not yet applicable')
  };
  const getMaturity=(dims)=>{
    const level=id=>dims.find(d=>d.id===id)?.level;
    let current=1;
    if(level('purpose')==='weak'&&level('accountability')==='weak') current=0;
    // A self-reported questionnaire cannot establish independent authority;
    // cap the suggested position at controlled integration (stage 3).
    else if(level('control')==='strong'&&level('visibility')==='strong'&&level('evidence')==='strong'&&level('adaptability')==='strong') current=3;
    else if(level('control')==='strong'&&level('visibility')!=='weak'&&level('evidence')!=='weak') current=3;
    else if(level('purpose')!=='weak'&&level('accountability')!=='weak') current=2;
    return {current,next:Math.min(current+1,5),stages:maturityStages};
  };
  const getUsage=(dims)=>{
    const level=id=>dims.find(d=>d.id===id)?.level;
    let current=0;
    if(level('purpose')!=='weak'&&level('accountability')!=='weak') current=1;
    if(level('control')!=='weak'&&level('accountability')==='strong') current=2;
    if(level('control')==='strong'&&level('visibility')!=='weak') current=3;
    if(level('control')==='strong'&&level('visibility')==='strong'&&level('evidence')==='strong') current=4;
    return {current,next:Math.min(current+1,4),stages:usageStages};
  };
  let index=0;
  let answers=Array(questions.length).fill(null);
  let report=null;
  let isSample=false;
  // Fictional, fixed example answers — same questionnaire and report generation as the real path.
  // These values never leave the browser, are never persisted, and are not user inputs.
  const exampleAnswers=['finance','financial','partial','strong','partial','partial','na','weak','partial','partial'];
  const $=(id)=>document.getElementById(id);
  const show=(name)=>{
    ['pa-intro','pa-question','pa-report'].forEach(id=>{const el=$(id);el.hidden=(id!=='pa-'+name && !(name==='intro'&&id==='pa-steps'));});
    window.scrollTo({top:0,behavior:'instant'});
  };
  const optValue=(v)=>v==='strong'?2:v==='partial'?1:v==='weak'?0:null;
  const getDimensions=()=>DIM.map(d=>{
    const vals=d.keys.map(i=>optValue(answers[i]));
    const rated=vals.filter(v=>v!==null);
    let level='na';
    if(rated.length){
      if(rated.some(v=>v===0)) level='weak';
      else if(rated.length<vals.length||rated.some(v=>v===1))level='partial';
      else level='strong';
    }
    return {...d,level};
  });
  const riskLabel=(value)=>{
    const x={
      financial:L('l’impact financier','financial impact'),
      service:L('la continuité du service','operational continuity'),
      customer:L('les conséquences pour les clients','customer impact'),
      regulatory:L('les obligations juridiques ou réglementaires','legal or regulatory exposure'),
      trust:L('la confiance et la réputation','trust and reputation')
    };
    return x[value]||L('les conséquences possibles','the potential consequences');
  };
  const contextLabel=(i,v)=>questions[i].options.find(o=>o.v===v)?.label||L('Non précisé','Not specified');
  const route=(suffix)=> (fr?'/':'/en/') + suffix;
  function evaluate(){
    const dims=getDimensions();
    const rank={weak:0,partial:1,na:2,strong:3};
    const prioritized=steps.map((s,i)=>({
      ...s,dim:dims.find(d=>d.id===s.id),
      sort:rank[dims.find(d=>d.id===s.id).level],
      i
    })).sort((a,b)=>a.sort-b.sort||a.i-b.i).slice(0,3);
    // A fully structured self-report needs validation and ongoing value review,
    // not introductory instructions to name an owner or define a first objective.
    if(dims.every(d=>d.level==='strong')){
      prioritized.splice(0,prioritized.length,
        {title:L('Tester les limites avec un incident simulé','Stress-test the controls with a simulated incident'),
         desc:L('Choisissez un cas d’échec réaliste : indisponibilité d’un outil, résultat inconnu ou tentative de doublon. Vérifiez la réaction attendue.','Pick a realistic failure: unavailable tool, unknown outcome or duplicate attempt. Validate the expected response.')},
        {title:L('Relier les preuves à ce qui est réellement déployé','Connect evidence to the actual deployment'),
         desc:L('Vérifiez que les journaux, tests et règles correspondent à la version utilisée, puis faites examiner les écarts par un tiers.','Check that logs, tests and rules match the deployed version, then have a reviewer challenge the gaps.')},
        {title:L('Mesurer la valeur et entretenir le dispositif','Measure value and keep controls current'),
         desc:L('Fixez une revue périodique des incidents, des coûts, des améliorations et des changements de règles.','Schedule periodic reviews of incidents, costs, improvements and rule changes.')}
      );
    }
    const weak=dims.filter(d=>d.level==='weak');
    const partial=dims.filter(d=>d.level==='partial');
    const structured=dims.filter(d=>d.level==='strong');
    const main=prioritized[0];
    const summary=weak.length
      ?L('Premier chantier à examiner : ','First issue to address: ')+main.title+'. '+L('Vos réponses suggèrent des points à clarifier, notamment autour de ','Your answers suggest areas to investigate, especially around ')+riskLabel(answers[1])+'.'
      :partial.length
      ?L('Votre organisation semble avoir posé plusieurs bases. La prochaine étape est de consolider les pratiques encore partielles, en particulier : ','You appear to have some foundations in place. The next move is to strengthen partial practices, especially: ')+main.title+'.'
      :L('Votre parcours semble bien structuré d’après vos réponses. Il reste à vérifier les preuves et la résistance des contrôles sur un cas concret.','Your pathway appears structured based on your answers. The next step is to validate evidence and test controls against a real scenario.');
    // Select the most helpful engagement, without turning the self-assessment into a certification.
    let offer;
    if(dims.find(d=>d.id==='purpose').level==='weak'||dims.find(d=>d.id==='accountability').level==='weak'){
      offer={title:L('Savoir où vous en êtes, sur pièces · Leap Readiness','Know where you stand, on evidence · Leap Readiness'),desc:L('En une semaine, sur un périmètre : la carte des écarts, le palier démontré et le plan pour atteindre le suivant.','In one week, on one scope: the gap map, the demonstrated tier and the plan to reach the next one.'),link:route(fr?'offre/':'offer/')};
    }else if(dims.find(d=>d.id==='control').level!=='strong'){
      offer={title:L('Poser les limites avant que l’IA agisse · REG Prevent','Set the limits before AI acts · REG Prevent'),desc:L('Identifier les situations sensibles et les contrôles à préparer avant que l’IA agisse.','Map sensitive situations and the controls to prepare before AI acts.'),link:route('portfolio/prevent/')};
    }else if(dims.find(d=>d.id==='visibility').level!=='strong'||dims.find(d=>d.id==='evidence').level!=='strong'){
      offer={title:L('Savoir ce que vous pourrez prouver · REG Prepare','Know what you will be able to prove · REG Prepare'),desc:L('Établir ce qui peut être retrouvé et prouvé, et ce qui reste encore inconnu.','Establish what can be reconstructed and demonstrated, and what remains unknown.'),link:route('portfolio/prepare/')};
    }else{
      offer={title:L('Tester vos contrôles sur un cas réel','Test your controls on a real case'),desc:L('Vos réponses ouvrent la voie à une revue concrète d’un parcours sensible, sans présumer de sa conformité.','Your answers suggest a focused review of one consequential workflow, without assuming it is compliant.'),link:route('portfolio/products/')+'#pf-available-title'};
    }
    return{dims,prioritized,summary,offer,structured:structured.length,maturity:getMaturity(dims),usage:getUsage(dims)};
  }
  function optionNode(o,selected){
    const label=document.createElement('label');label.className='pa-option';
    const input=document.createElement('input');input.type='radio';input.name='pathway-choice';input.value=o.v;input.checked=selected===o.v;
    const body=document.createElement('div');const head=document.createElement('span');head.textContent=o.label;body.appendChild(head);
    if(o.sub){const sub=document.createElement('small');sub.textContent=o.sub;body.appendChild(sub);}
    input.addEventListener('change',()=>{answers[index]=o.v;$('pa-next').disabled=false;renderStepper();$('pa-question-example').hidden=true;});
    label.append(input,body);return label;
  }
  // One question per screen. The stepper names every step; answered steps can be revisited.
  const stepName=(q)=>q.section.replace(/^\d+\s*·\s*/,'');
  const furthest=()=>{const i=answers.findIndex(a=>!a);return i===-1?questions.length-1:i;};
  function goTo(i){index=i;renderQuestion();$('pa-question-title').focus({preventScroll:true});}
  function renderStepper(){
    const reach=furthest();
    const items=questions.map((q,i)=>{
      const li=document.createElement('li');
      const state=i===index?'is-current':answers[i]?'is-done':'is-todo';
      li.className='pa-sstep '+state;
      const b=document.createElement('button');b.type='button';
      b.disabled=i===index||i>reach;
      if(i===index)b.setAttribute('aria-current','step');
      b.setAttribute('aria-label',L('Étape ','Step ')+(i+1)+' : '+stepName(q)+(answers[i]?L(' (répondu)',' (answered)'):''));
      b.append(makeElement('span','pa-sbar'),makeElement('span','pa-slabel',stepName(q)));
      b.addEventListener('click',()=>goTo(i));
      li.append(b);return li;
    });
    $('pa-stepper').replaceChildren(...items);
  }
  function renderQuestion(){
    const q=questions[index];
    $('pa-question-example').hidden=index!==0 || answers.some(a=>a!==null);
    $('pa-count').textContent=L('Question ','Question ')+String(index+1)+L(' sur ',' of ')+String(questions.length);
    $('pa-qsection').textContent=stepName(q);
    $('pa-question-title').textContent=q.title;
    $('pa-options').replaceChildren(...q.options.map(o=>optionNode(o,answers[index])));
    $('pa-back').disabled=index===0;
    $('pa-next').disabled=!answers[index];
    $('pa-next').replaceChildren(document.createTextNode((index===questions.length-1?L('Voir mon rapport','See my report'):L('Suivant','Next'))+' '),makeElement('span',null,'→'));
    renderStepper();
    const top=$('pa-question').getBoundingClientRect().top+window.scrollY-80;
    if(window.scrollY>top)window.scrollTo({top:Math.max(0,top),behavior:'instant'});
  }
  function makeElement(tag,cls,content){
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(content!==undefined)el.textContent=content;
    return el;
  }
  function reportText(){
    if(!report)return'';
    const rows=[
      'TENIR LABS — '+L('Auto-évaluation déclarative','Self-reported assessment'),
      ...(isSample?[L('EXEMPLE FICTIF — DONNÉES INVENTÉES — AUCUN SYSTÈME VÉRIFIÉ','FICTIONAL SAMPLE — INVENTED INPUTS — NO SYSTEM VERIFIED')]:[]),
      (isSample?L('Résultat illustratif, non issu de vos réponses','Illustrative result, not based on your answers'):L('Résultat indicatif, issu de vos réponses','Indicative result based on your answers'))+' · '+new Date().toLocaleDateString(fr?'fr-FR':'en-GB'),
      '',
      L('SYNTHÈSE','SUMMARY')+': '+report.summary,
      '',
      L('VOS TROIS PRIORITÉS','YOUR THREE PRIORITIES')
    ];
    report.prioritized.forEach((step,i)=>rows.push(String(i+1)+'. '+step.title+' — '+step.desc));
    rows.push('',L('PROCHAINE PISTE','SUGGESTED NEXT STEP')+': '+report.offer.title,report.offer.desc,'',
      L('DÉTAILS DE L’AUTO-ÉVALUATION','SELF-ASSESSMENT DETAILS'),
      L('Parcours de maturité estimé','Indicative maturity stage')+': '+report.maturity.stages[report.maturity.current].title,
      L('Étape suivante à vérifier','Next stage to check')+': '+report.maturity.stages[report.maturity.next].title,
      L('Parcours de l’usage','Use-case pathway')+': '+report.usage.stages[report.usage.current].title,
      L('Prochaine vérification','Next check')+': '+report.usage.stages[report.usage.current].next,
      '',L('SIX DIMENSIONS — ÉTATS DÉCLARÉS','SIX DIMENSIONS — SELF-REPORTED STATES'));
    for(const dim of report.dims)rows.push('• '+dim.name+': '+textStatus[dim.level]);
    rows.push('',
      L('Limites','Limits')+': '+L('Ces résultats reflètent uniquement vos réponses. Aucune preuve technique, aucun système et aucun statut de conformité n’ont été vérifiés.','These results reflect only your answers. No technical evidence, systems or compliance status were verified.'),
      'tenirlabs.cc');
    return rows.join('\n');
  }
  function labelledPara(cls,label,value){
    const el=makeElement('p',cls);
    el.append(makeElement('strong','',label),document.createTextNode(value));
    return el;
  }
  function renderReport(){
    report=evaluate();
    $('pa-example-banner').hidden=!isSample;
    $('pa-offer-actions').hidden=isSample;
    $('pa-restart').textContent=isSample?L('Commencer mon auto-évaluation','Start my assessment'):L('Recommencer','Start again');
    // Sample readers can inspect all detail; actual results retain the regular collapsed view.
    document.querySelector('.pa-report-details').open=isSample;
    $('pa-report-summary').textContent=report.summary;
    const mStages=report.maturity.stages,mCur=report.maturity.current,mNext=report.maturity.next;
    const cur=mStages[mCur],nxt=mStages[mNext];

    // Executive summary: position, next passage, first priority. Readable in 20 seconds.
    const execBlocks=[
      {k:L('POINT DE DÉPART · DÉCLARATIF','SELF-REPORTED STARTING POINT'),v:cur?cur.title:'—',cls:'is-current'},
      {k:L('ÉTAPE SUIVANTE À VÉRIFIER','NEXT STEP TO CHECK'),v:nxt?nxt.title:L('Parcours complet','Journey complete'),cls:'is-next'}
    ].map(b=>{
      const el=makeElement('div','pa-exec-block '+b.cls);
      el.append(makeElement('span','pa-exec-key',b.k),makeElement('strong','pa-exec-val',b.v));
      return el;
    });
    $('pa-exec-grid').replaceChildren(...execBlocks);

    // Horizontal milestone track. Trajectory, not verdict: no pass/fail colouring.
    const track=mStages.map(stage=>{
      const state=stage.n===mCur?'is-current':stage.n===mNext?'is-next':stage.n<mCur?'is-done':'is-later';
      const node=makeElement('div','pa-mstep '+state);
      node.setAttribute('role','listitem');
      if(stage.n===mCur)node.setAttribute('aria-current','step');
      // The number sits inside the node, as a milestone rather than a caption.
      const dot=makeElement('span','pa-mstep-dot',String(stage.n+1).padStart(2,'0'));
      const badge=stage.n===mCur?L('Vous êtes ici','You are here'):stage.n===mNext?L('Prochaine étape','Next step'):'';
      node.append(dot,makeElement('span','pa-mstep-title',stage.title));
      if(badge)node.append(makeElement('span','pa-mstep-badge',badge));
      return node;
    });
    $('pa-maturity-track').replaceChildren(...track);

    // The two stages that carry the decision, spelled out.
    const stageCards=[];
    if(cur){
      const c=makeElement('article','pa-stage-card is-current');
      c.append(makeElement('span','pa-stage-flag',L('VOUS ÊTES ICI','YOU ARE HERE')),
        makeElement('h3','',cur.title),
        makeElement('p','pa-stage-what',cur.desc),
        labelledPara('pa-stage-gate',L('Ce qui atteste cette étape : ','What evidences this stage: '),cur.gate));
      stageCards.push(c);
    }
    if(nxt){
      const c=makeElement('article','pa-stage-card is-next');
      c.append(makeElement('span','pa-stage-flag',L('PROCHAINE ÉTAPE','NEXT STEP')),
        makeElement('h3','',nxt.title),
        makeElement('p','pa-stage-what',nxt.desc),
        labelledPara('pa-stage-gate',L('À préparer : ','To prepare: '),nxt.gate));
      stageCards.push(c);
    }
    $('pa-stage-cards').replaceChildren(...stageCards);

    // Context restitution, so the result does not read as generic.
    const uCur=report.usage.stages[report.usage.current];
    const ctx=[
      [L('Où en est cet usage','Where this use case stands'),uCur?uCur.title:'—'],
      [L('Prochaine vérification','Next check'),uCur?uCur.next:'—']
    ];
    // Each term/description pair is wrapped, so the three-column grid keeps
    // a label with its own value instead of laying out six loose cells.
    const ctxNodes=ctx.map(([k,v])=>{
      const cell=makeElement('div','pa-context-cell');
      cell.append(makeElement('dt','',k),makeElement('dd','',v));
      return cell;
    });
    $('pa-context-grid').replaceChildren(...ctxNodes);

    // Word states, not filled bars: the answers are declarative, and a bar at 63%
    // reads as a measurement the questionnaire never made.
    const rows=report.dims.map((d,i)=>{
      const container=makeElement('div','pa-dimension is-'+d.level);
      container.append(makeElement('span','pa-dim-n',String(i+1).padStart(2,'0')),
        makeElement('strong','pa-dim-name',d.name),
        makeElement('span','pa-dim-state pa-dim-top',textStatus[d.level]));
      return container;
    });
    $('pa-dimensions').replaceChildren(...rows);
    const items=report.prioritized.map(s=>{const li=document.createElement('li');li.append(makeElement('strong','',s.title),makeElement('p','',s.desc));return li;});
    $('pa-priorities').replaceChildren(...items);
    $('pa-offer-title').textContent=report.offer.title;
    $('pa-offer-description').textContent=report.offer.desc;
    $('pa-learn').href=report.offer.link;
    $('pa-learn').textContent=L('Découvrir cette approche →','Explore this approach →');
    if(isSample){
      // Never prepare an email presenting invented answers as a genuine visitor's report.
      $('pa-talk').removeAttribute('href');
    }else{
      $('pa-talk').href='mailto:skiredj@gmail.com?subject='+encodeURIComponent(L('Parlons de mon rapport IA personnalisé','Discuss my personalized AI report'))+'&body='+encodeURIComponent(L('Bonjour,\n\nJe souhaite discuter des prochaines étapes suggérées par mon rapport TENIR Labs.\n\n','Hello,\n\nI would like to discuss the next steps suggested by my TENIR Labs report.\n\n')+reportText()+'\n\n'+L('Cordialement,','Best regards,'));
    }
    $('pa-feedback').textContent='';
    show('report');
    $('pa-report-title').focus({preventScroll:true});
  }
  async function copyReport(){
    const content=reportText();
    try{
      if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(content);
      else throw Error('clipboard unavailable');
      $('pa-feedback').textContent=L('Rapport copié.','Report copied.');
    }catch(err){
      const el=document.createElement('textarea');el.value=content;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();const ok=document.execCommand('copy');el.remove();
      $('pa-feedback').textContent=ok?L('Rapport copié.','Report copied.'):L('Copie indisponible : utilisez le téléchargement.','Copy unavailable: please download your report.');
    }
  }
  function downloadReport(){
    const text=reportText();
    const name='TENIR-'+(fr?'rapport-ia':'ai-report')+(isSample?'-EXEMPLE':'')+'-'+new Date().toISOString().slice(0,10)+'.txt';
    // ASCII file name: an accented name came back as a bare "download" in headless Chromium.
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download=name;
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  const beginAssessment=(focus)=>{
    isSample=false;report=null;index=0;answers=Array(questions.length).fill(null);
    const location=new URL(window.location.href);
    if(location.searchParams.has('example')){
      location.searchParams.delete('example');
      window.history.replaceState(null,'',location.pathname+location.search+location.hash);
    }
    renderQuestion();show('question');
    if(focus!==false)$('pa-question-title').focus({preventScroll:true});
  };
  const showExample=()=>{
    isSample=true;
    answers=exampleAnswers.slice();
    renderReport();
  };
  $('pa-start').addEventListener('click',()=>beginAssessment());
  $('pa-example-begin').addEventListener('click',()=>beginAssessment());
  if(new URLSearchParams(window.location.search).get('example')==='1')showExample();
  else if(new URLSearchParams(window.location.search).get('start')==='1')beginAssessment();
  $('pa-back').addEventListener('click',()=>{if(index>0){index--;renderQuestion();$('pa-question-title').focus({preventScroll:true});}});
  $('pa-next').addEventListener('click',()=>{
    if(answers[index]===null)return;
    if(index<questions.length-1){index++;renderQuestion();$('pa-question-title').focus({preventScroll:true});}
    else renderReport();
  });
  $('pa-restart').addEventListener('click',()=>{
    if(isSample){beginAssessment();return;}
    index=0;answers=Array(questions.length).fill(null);report=null;show('intro');$('pa-start').focus({preventScroll:true});
  });
  $('pa-copy').addEventListener('click',copyReport);
  $('pa-download').addEventListener('click',downloadReport);
  $('pa-print').addEventListener('click',()=>window.print());
})();
