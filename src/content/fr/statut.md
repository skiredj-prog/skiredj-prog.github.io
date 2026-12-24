---
title: Statut
kicker: Maturité réelle · relevé du 20 novembre 2026, TENIR-Gov et REG mis à jour le 24 décembre 2026
description: Statuts du canon, des brouillons REG et du runtime TENIR-Gov publié (5.7.7), avec périmètres et limites explicites.
lede: KB3 est la ligne de rendu active. Le baseline REG reste gelé ; RFC-4 v0.3 est ratifiée par l’auteur hors baseline. TENIR-Gov 5.7.7, publiée le 16 décembre, est la version courante et la référence commerciale, une release technique mono-hôte à garanties bornées, non qualifiée REG. Aucune certification de production.
sources: KB3 et politique v2 ; RFC REG ; TENIR-Gov v5.7.7 (tag et paquet PyPI du 16 décembre 2026 ; README, SECURITY.md et docs/5.7.7-scope.md au commit 753e3e2), releases v5.7.6 (20 novembre 2026) et v5.7.0 (24 octobre 2026) ; anciens journaux 5.6.x à titre historique ; STATUS.md du harnais
---

## À retenir avant de lire le détail

- **Le cadre et le standard ne sont pas le logiciel :** KB3 et REG décrivent des lignes de sens ou des règles proposées.
- **Le logiciel existe en bêta :** TENIR-Gov 5.7.7 est la version courante, pour un pilote contrôlé sur un hôte. Le harnais REG, lancé sur cette ligne le 13 décembre, rend un résultat incomplet, avec trois écarts déclarés : ce n’est pas une qualification.
- **Publié ne veut pas dire certifié :** aucune ligne de cette page ne prouve un déploiement client, une tolérance multi-hôte ou un effet externe exactement une fois.

## TENIR-Gov 5.7.7 en trois dimensions

<div class="table-scroll">
<table class="fit">
  <thead><tr><th>Dimension</th><th>État au 24 décembre 2026</th></tr></thead>
  <tbody>
    <tr><th scope="row">Disponibilité technique</th><td>Publiée le 16 décembre 2026 : <a href="https://pypi.org/project/tenir-governance/5.7.7/">paquet PyPI</a> et <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7">tag v5.7.7</a>, sur le commit <code>a959dc3</code>. Il n’y a ni release GitHub ni archive Zenodo, donc pas de DOI propre à cette version : citer le tag.</td></tr>
    <tr><th scope="row">Garanties</th><td>Limitées au périmètre documenté et testé : un hôte, un processus gouverneur, pilote contrôlé. FM-20 reste ouvert, le multi-hôte est désactivé. <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/docs/5.7.7-scope.md">Trois garanties sont exclues</a> : une autorité encore valide au moment de l’effet, un reçu signé pour chaque issue, un délai borné de propagation des révocations.</td></tr>
    <tr><th scope="row">Qualification</th><td>Non établie. La <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/README.md#measured-state-of-577">mesure REG du 13 décembre 2026</a> rend <code>INCOMPLETE</code> et <code>NOT_CERTIFIABLE</code>. Aucune revue indépendante n’est établie, et une intégration de bout en bout n’est pas démontrée.</td></tr>
  </tbody>
</table>
</div>

## Ce que la mesure REG du 13 décembre a donné

<p>La mesure lie un sujet et un instrument : le commit <code>21499b3bbc4dd44c9b3df5394de9bf0bc9fe3c11</code> de TENIR-Gov et le commit <code>80c2963f777edf80da7f892a135238811c89f94b</code> de reg-conformance, sous CPython 3.12.3 avec des dépendances figées. Le code de sortie est 2, ce qui n’est pas un PASS. <a href="https://github.com/skiredj-prog/tenir_governance/compare/21499b3bbc4dd44c9b3df5394de9bf0bc9fe3c11...a959dc3d8f9492107bf77dc9343cc2ea0626e198">Entre ce commit et le tag v5.7.7</a>, seuls changent cinq documents et un script de démonstration absent du paquet. Le tag lui-même n’a pas été mesuré.</p>

<div class="table-scroll">
<table class="fit">
  <thead><tr><th>Résultat des 61 lignes du harnais</th><th>Nombre</th></tr></thead>
  <tbody>
    <tr><td>PASS : les vecteurs exercés n’ont rien trouvé</td><td>21</td></tr>
    <tr><td>Écart d’implémentation déclaré (<code>CT-R4-004a</code>, <code>CT-R4-007</code>, <code>CT-R3-002</code>)</td><td>3</td></tr>
    <tr><td>Exercée par un contrôle, hors du code de sortie</td><td>1</td></tr>
    <tr><td>Non spécifiée par un texte ratifié</td><td>29</td></tr>
    <tr><td>Hors du périmètre déclaré</td><td>4</td></tr>
    <tr><td>Non applicable</td><td>3</td></tr>
    <tr><td>FAIL</td><td>0</td></tr>
  </tbody>
</table>
</div>

<p>Vingt-cinq lignes sur 61 sont donc réellement exercées. L’absence de FAIL ne vaut ni conformité ni certification.</p>

## Où en est chaque espace

<table>
  <thead><tr><th>Espace</th><th>État assumé par les sources</th></tr></thead>
  <tbody>
    <tr><td>TENIR 2.0</td><td>Nom du cadre dans l’espace canon. Ce nom n’est pas, à lui seul, l’institution de KB3.</td></tr>
    <tr><td>KB3</td><td>Ligne de rendu doctrinale instituée et active, par la déclaration du propriétaire du 19 octobre 2026. Les fichiers fournis avec cette déclaration ne contiennent pas d’enregistrement signé sous <code>00_GOVERNANCE/04_DECISIONS_AND_RATIFICATIONS</code>. Couche documentaire, hors du code. KB3 rend le sens ; il ne crée pas de sens souverain et n’est pas une nouvelle constitution. Les services ou applications spécialisés peuvent l’envelopper ou l’étendre ; ils ne doivent pas le redéfinir. TENIR-Gov doit s’y aligner ; il n’est pas KB3.</td></tr>
    <tr><td>KB2</td><td>Ligne de rendu antérieure, continuité seulement. Pas d’autorité active simultanée avec KB3. Le build du 30 mars 2026 est conservé. La note qui l’a nommé actif à l’institution est un contexte historique, pas l’autorité actuelle. KB1.1 est historique. Rédigé et curé avec assistance, auteur Abdelaziz Skiredj.</td></tr>
    <tr><td>REG</td><td>Baseline RFC-0 à RFC-7 gelé ; révision RFC-4 v0.3 ratifiée par son auteur le 19 novembre 2026 hors baseline gelée. Pas une norme adoptée par un organisme extérieur, ni une certification de runtime.</td></tr>
    <tr><td>TENIR-Gov</td><td>Logiciel open source bêta (« Development Status :: 4 - Beta »). Version courante : <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7">v5.7.7</a>, publiée le 16 décembre 2026. Publication ne signifie pas qualification d’un déploiement client.</td></tr>
    <tr><td>5.7.7</td><td>Paquet PyPI <a href="https://pypi.org/project/tenir-governance/5.7.7/">5.7.7</a>, publié le 16 décembre 2026 ; tag <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7">v5.7.7</a> sur le commit <code>a959dc3d8f9492107bf77dc9343cc2ea0626e198</code>. Release technique mono-hôte à garanties bornées, non qualifiée REG. Un appelant de la 5.7.6 doit adapter son code : le client de composition exige une durée maximale de HOLD (<code>τ_K</code>) et sa source, et une mesure obligatoire absente retient l’action (HOLD), sauf veto déjà établi. Le <a href="https://github.com/skiredj-prog/tenir_governance/blob/v5.7.7/CHANGELOG.md">journal des changements</a> détaille le passage.</td></tr>
    <tr><td>5.7.6</td><td>Release GitHub et paquet PyPI <a href="https://pypi.org/project/tenir-governance/5.7.6/">5.7.6</a>, publiés le 20 novembre 2026 ; tag <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.6">v5.7.6</a> sur le commit <code>1881c90bb33a0cf1218df5381698c4e3c8dd4df2</code>. Version précédente de la même ligne mono-hôte ; elle reçoit encore les correctifs de sécurité. Le 22 novembre, le harnais REG v0.7.0 lancé sur ce paquet n’a pas atteint le PASS. Elle succède à la 5.7.5 (<code>42513bf</code>) : fusionnée dans main le 20 novembre, mais jamais publiée (ni tag, ni release GitHub, ni paquet PyPI).</td></tr>
    <tr><td>5.7.0</td><td>Release GitHub et paquet PyPI <a href="https://pypi.org/project/tenir-governance/5.7.0/">5.7.0</a>, publiés le 24 octobre 2026 ; tag <a href="https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.0">v5.7.0</a> sur le commit <code>47ef67e3efc5f3008896a7d88bebf929fa0a98f0</code>. Elle n’est <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/SECURITY.md#supported-versions">plus maintenue depuis le 24 décembre 2026</a> : passer à la 5.7.7. Elle reste la cible déclarée de la suite reg-conformance.</td></tr>
    <tr><td>5.6.1</td><td>Publiée sur PyPI le 20 octobre 2026. Le journal consulté au 19 octobre portait encore « Pending release » : cette mention datait d’avant la publication.</td></tr>
    <tr><td>Harnais S1</td><td>Validation de laboratoire sur des entrelacements testés. Non-certification écrite en tête de dépôt.</td></tr>
    <tr><td>Schémas v1</td><td>Faisceau publiable de février 2026, hôtes d’exemple, stubs assumés.</td></tr>
  </tbody>
</table>


## Frontière de déploiement publiée

<p>Les <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/docs/DEPLOYMENT_BOUNDARIES_V5.7.0.md">frontières de déploiement</a> écrites pour la v5.7.0 valent toujours pour la 5.7.6 et la 5.7.7. Le <a href="https://github.com/skiredj-prog/tenir_governance/blob/753e3e2af5757b4c037c7bb56594646147a1967f/README.md">README</a> distingue publication, réussite de la CI et qualification d’un déploiement. Le périmètre annoncé est <strong>mono-hôte borné</strong>, sous manifeste de production vérifié et configuration de registre durable ; ce manifeste doit nommer la version installée, sinon le démarrage en production est refusé. La publication ne démontre ni qu’un client a installé le logiciel, ni un effet externe exactement une fois, ni la tolérance C3 multi-hôte. Les tests doivent être attribués à leur commit, environnement et sélection, sans transformer une couverture historique en garantie de cette release.</p>

## Audit historique de la 5.6.0 (ne décrit pas la version courante)

<p>Le document illustratif antérieur citait trois constats sur la v5.6.0. Leur présence ici documente l’historique ; elle ne signifie ni qu’ils persistent ni qu’ils sont corrigés dans chaque configuration des versions 5.7.x :</p>
<ul>
  <li><strong>F-01, commit.</strong> <code>reconcile_commit()</code> pourrait forcer une mutation sans revérifier la capacité. Un état RELEASED pourrait devenir COMMITTED, en violation de I8.</li>
  <li><strong>F-02, normalisation.</strong> <code>register_resource()</code> réinitialiserait l’état. Après crash ou rechargement, un signal de ressource disponible pourrait devenir faux.</li>
  <li><strong>F-03, assessment.</strong> Le vérificateur de linéarisabilité serait invalide. Des preuves LIN pourraient contenir des faux positifs.</li>
</ul>

<p>Le journal 5.6.1, alors non publié, décrivait des corrections : refuser <code>reconcile_commit()</code> hors réservation RESERVED, enregistrement de ressource non destructif, et d’autres corrections de sûreté « under review », dont le vérificateur de linéarisation. Le périmètre exclu y est explicite : tolérance byzantine, transport authentifié durci, attestation tierce, preuve d’effet externe exactly-once. Un essai Raft antérieur est rapporté : 46 tests passés sur le commit <code>8203705</code>, run GitHub <code>39205580977</code>, Python 3.11.17, localhost. Ce site ne rejoue pas ces tests. Pour conclure sur une version publiée, consulter son tag, ses résultats CI et un manifeste de déploiement correspondant.</p>

<p>Le gel de communication mentionné dans ce document illustratif était une condition historique préalable à la v5.7.0. La release a été publiée depuis ; sa publication ne transforme pas les tests en certification ni en déploiement prêt à l’emploi pour tout environnement.</p>

<p>Le paquet publié courant est <a href="https://pypi.org/project/tenir-governance/5.7.7/">tenir-governance 5.7.7</a> (ligne bêta). Deux working papers SSRN sont enregistrés sur la page <a href="/publications/">Publications</a> : <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7291620">7291620</a> et <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7197218">7197218</a>. Ils ne certifient pas le runtime, et ils ne sont pas KB3.</p>

## Décomptes de tests, chacun à sa version

<p>Pour la 5.7.7, le <a href="https://github.com/skiredj-prog/tenir_governance/actions/runs/49710533380">run de release</a>, sur le commit du tag, rapporte 1&nbsp;686 tests réussis sous Python 3.12.16. Ce total comprend les 81 tests Raft en loopback, lancés aussi à part : ne pas additionner les deux nombres.</p>

<p>Les anciennes sources R5/R4 montrent des périmètres de test différents : le journal 5.6.0 écrivait 787 tests ; un ancien README de <code>tenir_governance</code> indiquait 733 tests et la v5.4.2. Le README de <code>tenir-governance</code> parle de 557 tests et de 96&nbsp;% de couverture pour la R5. Le README de <code>tenir-gov</code> parle de 313 tests. Ce sont des phrases historiques de fichiers différents, pas une série unique ni des mesures d’une version 5.7.x. Aucun de ces décomptes n’a été rejoué pour ce site.</p>

## Ce qui n’est pas établi

<ul>
  <li>Certification de production, audit indépendant, ou preuve qu’un déploiement client dispose du manifeste validé liant les tests à son hôte réel.</li>
  <li>Tolérance byzantine ou tolérance aux pannes <strong>C3 multi-hôte</strong> : non revendiquées pour la 5.7.7. Le Raft de production multi-hôte reste bloqué par FM-20.</li>
  <li>Effet externe exactly-once. Le silence n’est pas une non-exécution. Le manuscrit le prend comme limite E1–E3, pas comme un théorème déployé.</li>
  <li>Rotation de clés et ancre de confiance signée dans le harnais S11.</li>
  <li>Adopteurs, contrats, ou résultats d’un programme UM6P. Les noms de profils <code>partner_a</code> et <code>partner_b</code> existent dans le code. Ils ne documentent pas un déploiement.</li>
  <li>Blueprint v4.4, cité par le code et par le manuscrit, absent des arbres clonés.</li>
</ul>

## Suite visible dans les sources, pas un calendrier

<p>La ligne antérieure demande que le châssis consomme un objet TENIR 2.0 complet au lieu de laisser l’implémentation définir la doctrine. KB3, sans créer un nouveau canon, demande en plus une seule ligne de rendu à la fois, la classe de conformité et le statut dégradé visibles, le contrat machine non renommé en silence, le mode d’exécution séparé de la posture, et la déclaration de ce qu’une surface publique simplifie. Le dessin 5.7.0 demande une réconciliation sûre, une persistance non destructive, un validateur de linéarisation fiable et un transport de consensus durci. Le README de conformance demande le <code>deployment.manifest</code> avant tout audit externe. STATUS.md du harnais demande de tenir la phrase de non-certification, et liste un reste documentaire hors dépôt. La politique de versions demande que chaque surface déclare l’autorité qu’elle n’a pas. Aucune de ces demandes n’est close par cette page.</p>
