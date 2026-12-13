/**
 * All 40 Slides for "La Blockchain & son Code"
 * Author: Hassen Achour · 3e année BI · Groupe 2 · IHEC Carthage (2026–2027)
 */
window.SLIDES = [
  // 1
  {
    chap: 'COUVERTURE',
    title: 'La Blockchain & son Code',
    scene: 'blockchain_hero',
    light: false,
    note: '<b>Planche 1 :</b> Accueil. Présenter la problématique : comment passer de la confiance bancaire à la preuve mathématique et au code Node.js.',
    html: `
      <div class="pad">
        <div class="split-left shade" style="width:43%">
          <div class="kick rv">SÉCURITÉ DES SI · 3e ANNÉE BI · IHEC CARTHAGE</div>
          <h1 class="h1 rv d1">La Blockchain <br><span class="ser" style="color:var(--must)">&amp; son Code</span></h1>
          <p class="p rv d2" style="margin-top:1em">De la confiance sans banque à l'exécution pas à pas en Node.js : comprendre, visualiser et vérifier.</p>
          <div class="rv d3" style="margin-top:1.4em">
            <span class="chip verm">Hassen Achour</span>
            <span class="chip teal">3e année BI · Groupe 2</span>
            <span class="chip must">Année 2026–2027</span>
          </div>
        </div>
      </div>`
  },
  // 2
  {
    chap: 'OUVERTURE',
    title: 'Un billet de 20 dinars…',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 2 :</b> Poser la question à l\'auditoire : pourquoi ce papier a-t-il de la valeur ? Introduire la notion de registre informatique.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">PLANCHE II · QUESTION D'OUVERTURE</div>
          <h2 class="h1 rv d1">Un billet de 20 dinars…<br><span class="ser" style="color:var(--must)">pourquoi vaut-il 20 dinars ?</span></h2>
          <div class="glass glass-must rv d2" style="margin-top:1.3em">
            <p class="p" style="color:var(--fg)">Pas pour la valeur du papier : parce que tout le monde croit qu'il sera accepté demain. Cette croyance partagée a un nom : <b>la confiance</b>.</p>
          </div>
          <div class="glass glass-accent rv d3" style="margin-top:1em">
            <div class="h3" style="color:var(--verm)">Le défi de 2008</div>
            <p class="p-sm" style="margin-top:.4em">« +1000 DT » sur votre compte n'est qu'une ligne dans la base de données d'une banque. Peut-on créer un registre numérique fiable sans autorité centrale ?</p>
          </div>
        </div>
      </div>`
  },
  // 3
  {
    chap: 'SOMMAIRE',
    title: 'Au programme de cette présentation',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 3 :</b> Plan en 5 parties. Cliquez sur n\'importe quelle carte pour sauter directement au chapitre.',
    html: `
      <div class="pad">
        <div class="kick rv">PLANCHE III · SOMMAIRE</div>
        <h2 class="h2 rv d1" style="margin-bottom:1.2em">Au programme de cette présentation</h2>
        <div class="grid-5 rv d2">
          <div class="glass glass-accent hoverable" style="cursor:pointer" onclick="App.go(3)">
            <div class="big" style="font-size:clamp(28px,2.8vw,52px);color:var(--verm)">01</div>
            <div class="h3" style="margin:.35em 0">Genèse &amp; Confiance</div>
            <p class="p-sm">De la monnaie de troc au registre partagé de Satoshi (Planches 4–11)</p>
          </div>
          <div class="glass glass-teal hoverable" style="cursor:pointer" onclick="App.go(11)">
            <div class="big" style="font-size:clamp(28px,2.8vw,52px);color:var(--teal)">02</div>
            <div class="h3" style="margin:.35em 0">Architecture &amp; Consensus</div>
            <p class="p-sm">SHA-256, blocs, chaîne, P2P, PoW et halving (Planches 12–21)</p>
          </div>
          <div class="glass glass-must hoverable" style="cursor:pointer" onclick="App.go(21)">
            <div class="big" style="font-size:clamp(28px,2.8vw,52px);color:var(--must)">03</div>
            <div class="h3" style="margin:.35em 0">Écosystème &amp; DICP</div>
            <p class="p-sm">Clés, 4 familles, chiffres 2026, Tunisie et grille DICP (Planches 22–27)</p>
          </div>
          <div class="glass glass-indigo hoverable" style="cursor:pointer" onclick="App.go(27)">
            <div class="big" style="font-size:clamp(28px,2.8vw,52px);color:var(--indigo)">04</div>
            <div class="h3" style="margin:.35em 0">Code Node.js</div>
            <p class="p-sm">Explication et exécution <i>blockchain discovery</i> (Planches 28–38)</p>
          </div>
          <div class="glass glass-accent hoverable" style="cursor:pointer;border-left-color:#fb923c" onclick="App.go(38)">
            <div class="big" style="font-size:clamp(28px,2.8vw,52px);color:#fb923c">05</div>
            <div class="h3" style="margin:.35em 0">Implémentation Rust</div>
            <p class="p-sm">Projet <code class="mono">blockchain_tp</code>, 6 modules &amp; perf <code class="mono">--release</code> (Planches 39–48)</p>
          </div>
        </div>
        <div class="glass rv d3" style="margin-top:1.2em;text-align:center">
          <p class="p-sm"><b>Fil rouge :</b> chaque concept théorique du cours 3 BI est ensuite vérifié ligne par ligne dans le code exécutable.</p>
        </div>
      </div>`
  },
  // 4
  {
    chap: '01 · GENÈSE',
    title: 'Chapitre 01 — La monnaie et la confiance',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 4 :</b> Ouverture de la Partie 1.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="big rv" style="color:var(--verm)">01</div>
          <h2 class="h1 rv d1">La monnaie, la confiance <br><span class="ser" style="color:var(--must)">et l'idée de Satoshi</span></h2>
          <p class="p rv d2" style="margin-top:1em">Remplacer la confiance dans une banque par les mathématiques.</p>
        </div>
      </div>`
  },
  // 5
  {
    chap: '01 · GENÈSE',
    title: 'Histoire de la monnaie',
    scene: 'ambient_cyber',
    light: true,
    note: '<b>Planche 5 :</b> De l\'échange direct à la ligne de base de données. Insister sur le point de bascule : qui a le droit d\'écrire dans le registre ?',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">01 · HISTOIRE DE LA MONNAIE</div>
        <h2 class="h2 rv d1" style="margin-bottom:.8em">De la pièce de monnaie à la ligne de base de données</h2>
        <div class="grid-3 rv d2">
          <div class="glass">
            <span class="chip must">Troc</span>
            <div class="h3" style="margin-top:.4em">Un cheval = deux bœufs</div>
            <p class="p-sm" style="margin-top:.3em">Échange direct : il faut trouver qui veut exactement ce que vous avez.</p>
          </div>
          <div class="glass">
            <span class="chip must">Primitives</span>
            <div class="h3" style="margin-top:.4em">Couteaux de bronze</div>
            <p class="p-sm" style="margin-top:.3em">600–200 av. J.-C. : un objet intermédiaire accepté par tous.</p>
          </div>
          <div class="glass">
            <span class="chip must">Pièces</span>
            <div class="h3" style="margin-top:.4em">Statère grec</div>
            <p class="p-sm" style="margin-top:.3em">Le sceau de l'autorité garantit le poids et le métal.</p>
          </div>
          <div class="glass">
            <span class="chip teal">Orfèvres</span>
            <div class="h3" style="margin-top:.4em">Bons de dépôt</div>
            <p class="p-sm" style="margin-top:.3em">« Bon pour une tonne d'or » : le papier circule par confiance.</p>
          </div>
          <div class="glass">
            <span class="chip indigo">1971</span>
            <div class="h3" style="margin-top:.4em">Changes flottants</div>
            <p class="p-sm" style="margin-top:.3em">Fin de l'étalon-or : monnaie fiduciaire (<i>fiducia</i> = confiance).</p>
          </div>
          <div class="glass glass-accent">
            <span class="chip verm">Banque</span>
            <div class="h3" style="margin-top:.4em">+1000 DT en BDD</div>
            <p class="p-sm" style="margin-top:.3em">Aujourd'hui, l'argent est une simple ligne dans une base de données.</p>
          </div>
        </div>
        <div class="glass glass-teal rv d3" style="margin-top:1em">
          <p class="p-sm"><b>À retenir :</b> Si l'argent n'est plus qu'un registre informatique, tout dépend de qui a le droit d'écrire dedans.</p>
        </div>
      </div>`
  },
  // 6
  {
    chap: '01 · GENÈSE',
    title: 'Le tiers de confiance et la double dépense',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 6 :</b> Expliquer pourquoi sans banque, un fichier numérique peut être copié (double dépense), et les 4 risques du modèle centralisé.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">01 · LE PROBLÈME POSÉ</div>
          <h2 class="h2 rv d1">Le tiers de confiance &amp; la double dépense</h2>
          <div class="grid-3 rv d2" style="margin-top:1em">
            <div class="glass"><div class="h3">1. Client</div><p class="p-sm">Tente de payer 10 € deux fois.</p></div>
            <div class="glass"><div class="h3">2. Vendeur</div><p class="p-sm">Interroge la banque à chaque achat.</p></div>
            <div class="glass glass-accent"><div class="h3">3. Banque</div><p class="p-sm">1er → OUI<br>2e → NON</p></div>
          </div>
          <div class="glass rv d3" style="margin-top:1em">
            <div class="h3" style="color:var(--must);margin-bottom:.4em">Les 4 limites du tiers de confiance centralisé</div>
            <p class="p-sm">• <b>Piratage :</b> cible unique concentrant toutes les données et soldes.<br>
            • <b>Panne / Disponibilité :</b> si le serveur tombe, aucun paiement ne passe.<br>
            • <b>Censure / Blocage :</b> un compte peut être gelé unilatéralement.<br>
            • <b>Frais &amp; délais :</b> intermédiaires obligatoires sur chaque transaction.</p>
          </div>
          <div class="stamp rv d4" style="--c:var(--verm);margin-top:.8em">CRISE DE 2008 : PEUT-ON FAIRE SANS BANQUE ?</div>
        </div>
      </div>`
  },
  // 7
  {
    chap: '01 · GENÈSE',
    title: 'La naissance de Bitcoin (2008)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 7 :</b> Satoshi Nakamoto, le livre blanc de 9 pages, le bloc Genesis, les 2 pizzas et l\'état fin 2026.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">01 · LA NAISSANCE DE BITCOIN</div>
          <h2 class="h2 rv d1">31 octobre 2008 : un PDF de 9 pages change la donne</h2>
          <div class="glass glass-must rv d2" style="margin-top:.9em">
            <div class="h3">Satoshi Nakamoto (2008)</div>
            <p class="p-sm">Publie <i>« Bitcoin: A Peer-to-Peer Electronic Cash System »</i>. Remplacer la confiance dans une institution par la confiance dans les <b>mathématiques</b> et un <b>réseau distribué</b>.</p>
          </div>
          <div class="grid-2 rv d3" style="margin-top:.9em">
            <div class="glass"><span class="chip verm">31 oct. 2008</span><p class="p-sm" style="margin-top:.3em">Publication du livre blanc de 9 pages</p></div>
            <div class="glass"><span class="chip must">3 janv. 2009</span><p class="p-sm" style="margin-top:.3em">Création du bloc Genesis (Bloc n° 0)</p></div>
            <div class="glass"><span class="chip teal">Mai 2010</span><p class="p-sm" style="margin-top:.3em">1er achat réel : 2 pizzas = 10 000 BTC</p></div>
            <div class="glass"><span class="chip indigo">Nov. 2026</span><p class="p-sm" style="margin-top:.3em">Près de 978 000 blocs validés (~977 800)</p></div>
          </div>
        </div>
      </div>`
  },
  // 8
  {
    chap: '01 · GENÈSE',
    title: 'Le registre partagé (P2P Interactif)',
    scene: 'p2p_ledger',
    light: false,
    note: '<b>Planche 8 :</b> Cliquer sur le bouton pour simuler la triche de Bob en direct dans la scène 3D !',
    html: `
      <div class="pad">
        <div class="split-left shade" style="width:41%">
          <div class="kick rv">01 · LE REGISTRE PARTAGÉ</div>
          <h2 class="h2 rv d1">Un grand livre copié chez tous : la majorité fait foi</h2>
          <div class="glass rv d2" style="margin-top:.9em">
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b>Copie globale :</b> Tunis, Paris, Tokyo et Bob gardent chacun le grand livre complet (01/08 Alice → Bob : 250).</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b>Diffusion :</b> Une nouvelle opération (Alice → Carole : 15) est envoyée à tous.</div></div>
            <div class="step-row"><div class="step-num">3</div><div class="p-sm"><b>Falsification :</b> Bob modifie sa copie locale pour s'attribuer 2500 au lieu de 250.</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">4</div><div class="p-sm"><b>Rejet immédiat :</b> Sa copie diffère de toutes les autres : le réseau la rejette.</div></div>
          </div>
          <div class="rv d3" style="margin-top:1em;display:flex;gap:.8em;align-items:center">
            <button class="btn-action" id="btn-bob-cheat" onclick="App.toggleBobCheat()">⚡ Simuler la triche de Bob (3D)</button>
            <span class="p-sm" id="bob-status">État : Réseau synchronisé ✓</span>
          </div>
        </div>
      </div>`
  },
  // 9
  {
    chap: '01 · GENÈSE',
    title: 'Le cahier des charges',
    scene: 'ambient_cyber',
    light: true,
    note: '<b>Planche 9 :</b> Les 7 exigences de Satoshi et leurs réponses techniques.',
    html: `
      <div class="pad">
        <div class="kick rv">01 · LE CAHIER DES CHARGES</div>
        <h2 class="h2 rv d1" style="margin-bottom:.8em">Sept exigences, sept réponses techniques</h2>
        <div class="glass rv d2">
          <table class="cmp">
            <thead><tr><th>Exigence fonctionnelle</th><th>↔</th><th>Réponse technique Blockchain</th></tr></thead>
            <tbody>
              <tr><td>Transactions irréversibles</td><td>↔</td><td><b>Chaînage des blocs par empreinte</b></td></tr>
              <tr><td>Transactions infalsifiables</td><td>↔</td><td><b>Hash SHA-256 + signature électronique</b></td></tr>
              <tr><td>Paiement sans tiers de confiance</td><td>↔</td><td><b>Réseau pair-à-pair + consensus</b></td></tr>
              <tr><td>Monnaie créée sans autorité</td><td>↔</td><td><b>Récompense des mineurs (coinbase)</b></td></tr>
              <tr><td>Public, vérifiable, pseudonyme</td><td>↔</td><td><b>Adresses dérivées des clés publiques</b></td></tr>
              <tr><td>Protégé contre la double dépense</td><td>↔</td><td><b>Preuve de travail + 6 confirmations</b></td></tr>
              <tr><td>Pensé pour Internet</td><td>↔</td><td><b>Messages diffusés sur tout le réseau</b></td></tr>
            </tbody>
          </table>
        </div>
      </div>`
  },
  // 10
  {
    chap: '01 · GENÈSE',
    title: 'Analogie du livre',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 10 :</b> L\'analogie mécanique des livres empilés pour comprendre l\'immutabilité.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">01 · ANALOGIE DU LIVRE</div>
          <h2 class="h2 rv d1">Une page pleine ? On ouvre la suivante, avec un résumé</h2>
          <div class="grid-3 rv d2" style="margin-top:1em">
            <div class="glass glass-teal"><div class="h3">Livre 1 (Bloc 0)</div><p class="p-sm">Premières opérations.<br>Empreinte : <code class="mono">000e81...</code></p></div>
            <div class="glass glass-must"><div class="h3">Livre 2 (Bloc 1)</div><p class="p-sm">Commence par <code class="mono">000e81...</code> + nouvelles opérations.</p></div>
            <div class="glass glass-indigo"><div class="h3">Livre 3 (Bloc 2)</div><p class="p-sm">Commence par le résumé du Livre 2 + nouvelles ops.</p></div>
          </div>
          <div class="glass glass-accent rv d3" style="margin-top:1em">
            <div class="h3" style="color:var(--verm)">Conséquence mécanique de l'empilement</div>
            <p class="p-sm" style="margin-top:.3em">Changer une ancienne page modifie son résumé : le livre suivant ne correspond plus, et toute la suite de la chaîne est cassée. Pour falsifier le passé, il faudrait réécrire tous les livres suivants.</p>
          </div>
        </div>
      </div>`
  },
  // 11
  {
    chap: '01 · GENÈSE',
    title: 'Synthèse : Le basculement de paradigme',
    scene: 'ambient_cyber',
    light: true,
    note: '<b>Planche 11 :</b> Tableau comparatif final de la Partie 1.',
    html: `
      <div class="pad">
        <div class="kick rv">01 · SYNTHÈSE</div>
        <h2 class="h2 rv d1" style="margin-bottom:.9em">Le basculement de paradigme</h2>
        <div class="grid-2 rv d2">
          <div class="glass glass-accent">
            <div class="h3" style="color:var(--verm);margin-bottom:.6em">🏦 Modèle Centralisé (Banque)</div>
            <p class="p-sm">• <b>Registre unique :</b> dans les serveurs de la banque.<br>
            • <b>Confiance :</b> repose sur une institution et la loi.<br>
            • <b>Risques :</b> point unique de panne, piratage, censure.<br>
            • <b>Identité :</b> compte nominatif vérifié (KYC).<br>
            • <b>Émission :</b> décidée par la banque centrale.</p>
          </div>
          <div class="glass glass-teal">
            <div class="h3" style="color:var(--teal);margin-bottom:.6em">⛓️ Modèle Distribué (Blockchain)</div>
            <p class="p-sm">• <b>Registre répliqué :</b> copié chez des milliers de nœuds.<br>
            • <b>Confiance :</b> repose sur SHA-256, signatures et consensus.<br>
            • <b>Robustesse :</b> aucun point unique de panne.<br>
            • <b>Identité :</b> pseudonymat via adresses publiques (<code class="mono">bc1q…</code>).<br>
            • <b>Émission :</b> programmée, plafonnée à <b>21 millions de BTC</b>.</p>
          </div>
        </div>
      </div>`
  },
  // 12
  {
    chap: '02 · ARCHITECTURE',
    title: 'Chapitre 02 — Les briques techniques & le consensus',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 12 :</b> Ouverture de la Partie 2 : technique et mathématiques.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="big rv" style="color:var(--teal)">02</div>
          <h2 class="h1 rv d1">Les briques techniques <br><span class="ser" style="color:var(--must)">&amp; le consensus</span></h2>
          <p class="p rv d2" style="margin-top:1em">Empreinte, bloc, chaînage, réseau P2P, minage et règle de la majorité.</p>
        </div>
      </div>`
  },
  // 13
  {
    chap: '02 · ARCHITECTURE',
    title: 'Brique 1 : L\'empreinte SHA-256 (Interactive)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 13 :</b> Testez l\'effet avalanche en direct en tapant du texte dans le champ interactif !',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">02 · BRIQUE 1 : L'EMPREINTE</div>
          <h2 class="h2 rv d1">SHA-256 : une empreinte digitale pour chaque message</h2>
          <div class="glass rv d2" style="margin-top:.8em">
            <div class="p-sm"><b>Effet avalanche :</b> changer 1 seul bit bouleverse toute l'empreinte</div>
            <div class="code-box" style="margin-top:.5em;font-size:.78em">
              <span class="str">"hello world"</span> → <span class="num">b94d27b9934d3e08a52e52d7da7dabfa...</span><br>
              <span class="str">"Hello world"</span> → <span class="fn">64ec88ca00b268e5ba1a35678a1b5316...</span>
            </div>
            <div style="margin-top:.8em">
              <label class="p-sm" style="display:block;margin-bottom:.3em">⚡ <b>Testeur SHA-256 en direct (WebCrypto) :</b></label>
              <input type="text" class="sandbox-input" id="sha-input" value="hello world" oninput="App.runLiveSha(this.value)">
              <div class="live-out" id="sha-output">b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9</div>
            </div>
          </div>
          <div class="grid-2 rv d3" style="margin-top:.8em">
            <div class="glass"><span class="chip teal">Déterministe &amp; Rapide</span><p class="p-sm">Même message = même hash en &lt; 1 ms.</p></div>
            <div class="glass"><span class="chip verm">À sens unique &amp; Sensible</span><p class="p-sm">Irréversible ; 1 bit modifié change ~50% des bits.</p></div>
          </div>
        </div>
      </div>`
  },
  // 14
  {
    chap: '02 · ARCHITECTURE',
    title: 'Brique 2 : Anatomie 3D d\'un bloc',
    scene: 'block_anatomy',
    light: false,
    note: '<b>Planche 14 :</b> Survolez ou cliquez sur chaque champ à gauche pour isoler et illuminer la couche correspondante dans le bloc 3D éclaté à droite.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">02 · BRIQUE 2 : LE BLOC</div>
          <h2 class="h2 rv d1">Anatomie 3D d'un bloc : un en-tête à 6 champs (80 octets)</h2>
          <div class="glass rv d2" style="margin-top:.8em">
            <p class="p-sm" style="margin-bottom:.6em">Survolez un champ pour l'inspecter dans le modèle 3D :</p>
            <div class="step-row" style="cursor:pointer" onmouseenter="Scene3D.setHighlightLayer(0)" onmouseleave="Scene3D.setHighlightLayer(-1)"><span class="chip indigo">version (4 o)</span><span class="p-sm">Numéro de version des règles du bloc.</span></div>
            <div class="step-row" style="cursor:pointer" onmouseenter="Scene3D.setHighlightLayer(1)" onmouseleave="Scene3D.setHighlightLayer(-1)"><span class="chip">previousBlockHash (32 o)</span><span class="p-sm">Empreinte du bloc précédent (chaînage).</span></div>
            <div class="step-row" style="cursor:pointer" onmouseenter="Scene3D.setHighlightLayer(2)" onmouseleave="Scene3D.setHighlightLayer(-1)"><span class="chip indigo">merkleRootHash (32 o)</span><span class="p-sm">Empreinte racine des transactions.</span></div>
            <div class="step-row" style="cursor:pointer" onmouseenter="Scene3D.setHighlightLayer(3)" onmouseleave="Scene3D.setHighlightLayer(-1)"><span class="chip teal">time (4 o)</span><span class="p-sm">Horodatage en secondes depuis 1970.</span></div>
            <div class="step-row" style="cursor:pointer" onmouseenter="Scene3D.setHighlightLayer(4)" onmouseleave="Scene3D.setHighlightLayer(-1)"><span class="chip must">bits (4 o)</span><span class="p-sm">Cible de difficulté sous forme compacte.</span></div>
            <div class="step-row" style="cursor:pointer;margin-bottom:0" onmouseenter="Scene3D.setHighlightLayer(5)" onmouseleave="Scene3D.setHighlightLayer(-1)"><span class="chip verm">nonce (4 o LE)</span><span class="p-sm">Nombre cherché par les mineurs.</span></div>
          </div>
          <div class="code-box rv d3" style="margin-top:.7em;text-align:center">hash_bloc = <span class="fn">SHA-256</span>( <span class="fn">SHA-256</span>( en-tête ) )</div>
        </div>
      </div>`
  },
  // 15
  {
    chap: '02 · ARCHITECTURE',
    title: 'Brique 3 : Arbre de Merkle & Effet Domino',
    scene: 'merkle_domino',
    light: false,
    note: '<b>Planche 15 :</b> Cliquez sur "Altérer Bloc 1" pour voir la chaîne 3D se briser par effet domino.',
    html: `
      <div class="pad">
        <div class="split-left shade" style="width:41%">
          <div class="kick rv">02 · BRIQUE 3 : LE CHAÎNAGE</div>
          <h2 class="h2 rv d1">Arbre de Merkle et effet domino sur la chaîne</h2>
          <div class="glass glass-must rv d2" style="margin-top:.9em">
            <div class="h3">1. L'arbre de Merkle : résumer 2 000 transactions en 1 hash</div>
            <p class="p-sm" style="margin-top:.3em">Les transactions sont hachées deux à deux jusqu'à obtenir une unique racine (<code class="mono">merkleRootHash</code>). Permet aussi la vérification légère (SPV).</p>
            <div class="code-box" style="margin-top:.5em;font-size:.78em">Tx1 + Tx2 → H12  |  Tx3 + Tx4 → H34  ⇒  <span class="fn">H</span>(H12 + H34) = merkleRootHash</div>
          </div>
          <div class="glass glass-accent rv d3" style="margin-top:.9em">
            <div class="h3" style="color:var(--verm)">2. Effet domino : Bloc 1 altéré (250 → 2500)</div>
            <p class="p-sm" style="margin-top:.3em">Bloc 0 intact → Bloc 1 change de hash → Bloc 2 &amp; Bloc 3 ont un lien rompu → <b>CHAÎNE INVALIDE</b>.</p>
            <button class="btn-action" id="btn-tamper" style="margin-top:.7em" onclick="App.toggleTamper()">💥 Altérer le Bloc 1 (Effet Domino 3D)</button>
          </div>
        </div>
      </div>`
  },
  // 16
  {
    chap: '02 · ARCHITECTURE',
    title: 'Brique 4 : Réseau P2P & Attaque par éclipse',
    scene: 'ambient_cyber',
    light: true,
    note: '<b>Planche 16 :</b> Rôles des nœuds et vulnérabilité d\'amorçage (seed servers).',
    html: `
      <div class="pad">
        <div class="kick rv">02 · BRIQUE 4 : RÉSEAU P2P</div>
        <h2 class="h2 rv d1" style="margin-bottom:.8em">Des milliers de nœuds égaux, sans serveur central</h2>
        <div class="grid-3 rv d2">
          <div class="glass glass-teal"><div class="h3">Partie prenante</div><p class="p-sm">Émet ou reçoit des paiements (portefeuille).</p></div>
          <div class="glass glass-indigo"><div class="h3">Relais (Full Node)</div><p class="p-sm">Vérifie les règles, stocke la chaîne et propage.</p></div>
          <div class="glass glass-must"><div class="h3">Mineur</div><p class="p-sm">Assemble les transactions et cherche le nonce.</p></div>
        </div>
        <div class="grid-2 rv d3" style="margin-top:1em">
          <div class="glass">
            <div class="h3">Découverte &amp; veille (Bitcoin Core)</div>
            <p class="p-sm" style="margin-top:.4em">• <b>Propagation :</b> diffusion de proche en proche (quelques sec.).<br>
            • <b>Veille périodique :</b> ping toutes les 30 min ; absent après 90 min ; IP diffusée / 24 h.<br>
            • <b>Amorçage :</b> liste d'IP fournie au 1er démarrage par des <i>seed servers</i>.</p>
          </div>
          <div class="glass glass-accent">
            <div class="h3" style="color:var(--verm)">⚠ Point faible : attaque par éclipse</div>
            <p class="p-sm" style="margin-top:.4em">Pour éviter un tiers de confiance, les <i>seed servers</i> n'ont pas de certificat d'authentification. Un attaquant peut s'interposer au 1er démarrage et isoler un nœud avec de fausses IP.</p>
          </div>
        </div>
      </div>`
  },
  // 17
  {
    chap: '02 · ARCHITECTURE',
    title: 'Preuve de Travail — Graphiques 3D',
    scene: 'pow_charts_3d',
    light: false,
    note: '<b>Planche 17 :</b> Graphiques 3D animés : à gauche les essais moyens (échelle log, ×16 par zéro), à droite les temps réels mesurés en Node.js.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">02 · PREUVE DE TRAVAIL (GRAPHIQUE 3D)</div>
        <h2 class="h2 rv d1" style="font-size:clamp(18px,1.85vw,34px)">Trouver le bon nonce : facile à vérifier, coûteux à chercher</h2>
        <div class="glass rv d2" style="margin-top:auto;max-width:780px">
          <div class="p-sm"><b>Probabilité de N bits à zéro = 1 / 2<sup>N</sup></b> · Aujourd'hui Bitcoin exige ~19 zéros hexadécimaux (76 bits à 0) : des milliards de milliards d'essais !</div>
          <div class="chart3d-legend">
            <span><i class="leg-dot" style="background:var(--teal)"></i>Essais moyens : 16 → 16,7 M (échelle log)</span>
            <span><i class="leg-dot" style="background:var(--must)"></i>Exécution réelle Node.js : 1 ms → 12 241 ms</span>
          </div>
        </div>
      </div>`
  },
  // 18
  {
    chap: '02 · ARCHITECTURE',
    title: 'Le minage en action (toutes les 10 minutes)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 18 :</b> Les 4 étapes d\'un bloc toutes les 10 minutes et la maturité de 100 blocs pour la coinbase.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">02 · LE MINAGE EN ACTION</div>
          <h2 class="h2 rv d1">Les mineurs : ce qui se passe toutes les 10 minutes</h2>
          <div class="grid-2 rv d2" style="margin-top:1em">
            <div class="glass"><div class="h3" style="color:var(--teal)">1. En attente</div><p class="p-sm">Les paiements signés attendent dans le mempool P2P.</p></div>
            <div class="glass"><div class="h3" style="color:var(--must)">2. Loterie ASIC</div><p class="p-sm">Test de milliards de nonces/s (~1 ZH/s mondial).</p></div>
            <div class="glass"><div class="h3" style="color:var(--verm)">3. Un gagnant publie</div><p class="p-sm">Le 1er sous la cible diffuse son bloc à tous.</p></div>
            <div class="glass"><div class="h3" style="color:var(--indigo)">4. Tout le monde vérifie</div><p class="p-sm">Vérifié en 1 calcul : le gagnant reçoit sa récompense.</p></div>
          </div>
          <div class="glass glass-must rv d3" style="margin-top:.9em">
            <p class="p-sm"><b>Note :</b> la récompense (coinbase) n'est dépensable par le mineur qu'après <b>100 blocs de confirmation</b>.</p>
          </div>
        </div>
      </div>`
  },
  // 19
  {
    chap: '02 · ARCHITECTURE',
    title: 'Économie programmée : Halving & 21 M BTC (3D)',
    scene: 'halving_3d',
    light: false,
    note: '<b>Planche 19 :</b> Graphique 3D du Halving tous les 210 000 blocs (barres corail) et courbe cumulée vers le plafond de 21 millions de BTC (tube indigo).',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">02 · ÉCONOMIE PROGRAMMÉE (GRAPHIQUE 3D)</div>
        <h2 class="h2 rv d1" style="font-size:clamp(18px,1.85vw,34px)">Ajustement tous les 2016 blocs &amp; Halving vers 21 M BTC</h2>
        <div class="grid-2 rv d2" style="max-width:680px;margin-top:auto">
          <div class="glass glass-teal">
            <div class="h3">2016 blocs = 14 jours</div>
            <p class="p-sm">14 j × 24 h × 6 blocs/h = 2016. La cible est recalculée pour maintenir <b>10 min/bloc</b>.</p>
          </div>
          <div class="glass glass-accent">
            <div class="h3">Halving (210 000 blocs)</div>
            <p class="p-sm">50 → 25 → 12,5 → 6,25 → <b>3,125 BTC</b> (avril 2024) → 1,5625 vers 2028. Plafond : <b>21 M BTC</b>.</p>
          </div>
        </div>
      </div>`
  },
  // 20
  {
    chap: '02 · ARCHITECTURE',
    title: 'Le consensus : Résolution d\'un Fork',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 20 :</b> Compétition Sami vs Lina : la chaîne la plus longue (plus grande preuve de travail cumulée) l\'emporte.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">02 · LE CONSENSUS</div>
          <h2 class="h2 rv d1">Deux gagnants simultanés ? La plus longue chaîne l'emporte</h2>
          <div class="glass rv d2" style="margin-top:.9em">
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b>Compétition :</b> Sami et Lina trouvent le bloc 101 presque en même temps.</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b>Tolérance :</b> chaque nœud garde les deux branches en privilégiant le 1er reçu.</div></div>
            <div class="step-row"><div class="step-num">3</div><div class="p-sm"><b>Convergence :</b> le bloc 102 est miné sur la branche de Sami : elle devient plus longue.</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">4</div><div class="p-sm"><b>Règle d'or :</b> tout le monde bascule sur la chaîne la plus longue ; l'autre est abandonnée.</div></div>
          </div>
          <div class="rv d3" style="margin-top:.8em">
            <span class="chip teal">✓ Empreinte valide</span>
            <span class="chip must">✓ &lt; Cible (PoW)</span>
            <span class="chip indigo">✓ Transactions valides</span>
          </div>
        </div>
      </div>`
  },
  // 21
  {
    chap: '02 · ARCHITECTURE',
    title: 'Sécurité du consensus : Règle des 6 confirmations (3D)',
    scene: 'double_spend_3d',
    light: false,
    note: '<b>Planche 21 :</b> Courbes 3D de Satoshi (2008) : sans > 51% de puissance, la probabilité de rattraper 6 blocs tend vers 0.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">02 · SÉCURITÉ DU CONSENSUS (GRAPHIQUE 3D)</div>
        <h2 class="h2 rv d1" style="font-size:clamp(18px,1.85vw,34px)">Contrecarrer la double dépense : la règle des 6 confirmations</h2>
        <div class="glass glass-must rv d2" style="max-width:560px;margin-top:auto">
          <div class="h3">La parade des 6 blocs (Loi de Poisson)</div>
          <p class="p-sm" style="margin-top:.4em">• <b>Attaque :</b> miner en secret une branche parallèle pour annuler un paiement.<br>
          • <b>Attente :</b> le vendeur attend <b>6 confirmations (≈ 1 heure)</b>.<br>
          • <b>Seuil des 51 % :</b> sans majorité de puissance, la probabilité de succès s'effondre.</p>
          <div class="chart3d-legend">
            <span><i class="leg-dot" style="background:var(--teal)"></i>q = 10%</span>
            <span><i class="leg-dot" style="background:var(--indigo)"></i>q = 25%</span>
            <span><i class="leg-dot" style="background:var(--must)"></i>q = 40%</span>
            <span><i class="leg-dot" style="background:var(--verm)"></i>q = 48%</span>
          </div>
        </div>
      </div>`
  },
  // 22
  {
    chap: '03 · ÉCOSYSTÈME',
    title: 'Chapitre 03 — Clés, écosystème 2026 & sécurité des SI',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 22 :</b> Ouverture de la Partie 3.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="big rv" style="color:var(--must)">03</div>
          <h2 class="h1 rv d1">Clés, écosystème 2026 <br><span class="ser" style="color:var(--teal)">&amp; sécurité des SI</span></h2>
          <p class="p rv d2" style="margin-top:1em">Des portefeuilles cryptographiques à la grille DICP et au contexte tunisien.</p>
        </div>
      </div>`
  },
  // 23
  {
    chap: '03 · ÉCOSYSTÈME',
    title: 'Clés & Portefeuilles',
    scene: 'ambient_cyber',
    light: true,
    note: '<b>Planche 23 :</b> Chaîne de dérivation de la graine (12/24 mots) jusqu\'au paiement signé.',
    html: `
      <div class="pad">
        <div class="kick rv">03 · CLÉS &amp; PORTEFEUILLES</div>
        <h2 class="h2 rv d1" style="margin-bottom:.8em">De la graine (12/24 mots) au paiement signé</h2>
        <div class="grid-3 rv d2">
          <div class="glass glass-accent"><span class="chip verm">1. Graine (SECRET)</span><div class="h3" style="margin-top:.4em">12 ou 24 mots</div><p class="p-sm">Secret ultime permettant de tout régénérer.</p></div>
          <div class="glass glass-accent"><span class="chip verm">2. Clé privée (SECRET)</span><div class="h3" style="margin-top:.4em">Signe les paiements</div><p class="p-sm">Ne quitte jamais le portefeuille.</p></div>
          <div class="glass glass-teal"><span class="chip teal">3. Clé publique (PUBLIC)</span><div class="h3" style="margin-top:.4em">Vérifie la signature</div><p class="p-sm">Dérivée mathématiquement de la privée.</p></div>
        </div>
        <div class="grid-2 rv d3" style="margin-top:1em">
          <div class="glass glass-indigo"><span class="chip indigo">4. Adresse</span> <code class="mono">bc1q…</code><p class="p-sm" style="margin-top:.3em">Condensée et donnée pour recevoir des fonds.</p></div>
          <div class="glass glass-must"><span class="chip must">5. Paiement signé</span><p class="p-sm" style="margin-top:.3em">Vérifiable par tous les nœuds sans connaître la clé privée.</p></div>
        </div>
        <div class="glass rv d4" style="margin-top:1em">
          <p class="p-sm"><b>« Pas vos clés, pas vos bitcoins. »</b> Aucune banque ne peut réinitialiser votre graine. Graine perdue = bitcoins perdus ; graine volée = bitcoins volés.</p>
        </div>
      </div>`
  },
  // 24
  {
    chap: '03 · ÉCOSYSTÈME',
    title: 'Transparence & Pseudonymat',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 24 :</b> Tout est public sur mempool.space : exemple du Bloc 439 800 et du Bloc 0 (Genesis).',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">03 · TRANSPARENCE &amp; PSEUDONYMAT</div>
          <h2 class="h2 rv d1">Parcourir la blockchain : tout est public sur mempool.space</h2>
          <div class="glass glass-teal rv d2" style="margin-top:.9em">
            <div class="h3">Le bloc n° 439 800 à la loupe</div>
            <p class="p-sm" style="margin-top:.3em">• <b>Contenu :</b> 1 914 transactions, plus de 7 000 BTC échangés.<br>
            • <b>1re transaction :</b> récompense du mineur (coinbase).<br>
            • <b>Pseudonymat :</b> aucun nom n'apparaît, mais chaque flux reste traçable pour toujours.</p>
          </div>
          <div class="code-box rv d3" style="margin-top:.8em;font-size:.76em">
            <div class="code-head"><span>Bloc 0 (Genesis · 3 janv. 2009)</span><span>Difficulté : 1</span></div>
            Hash : <span class="fn">000000000019d6689c085ae165831e93…</span><br>
            Merkle : <span class="str">4a5e1e4baab89f3a…deda33b</span><br>
            Nonce : <span class="num">2083236893</span> · Tx (1) : coinbase → 1A1zP1eP… : <span class="num">50 BTC</span>
          </div>
        </div>
      </div>`
  },
  // 25
  {
    chap: '03 · ÉCOSYSTÈME',
    title: 'Écosystème Crypto : 4 familles',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 25 :</b> Ne pas confondre Bitcoin, Ethereum, Stablecoins et MNBC.',
    html: `
      <div class="pad" >
        <div class="kick rv">03 · ÉCOSYSTÈME CRYPTO</div>
        <h2 class="h2 rv d1" style="margin-bottom:.8em">Au-delà de Bitcoin : quatre familles à ne pas confondre</h2>
        <div class="grid-4 rv d2">
          <div class="glass glass-must">
            <div class="h3" style="color:var(--must)">Bitcoin</div>
            <p class="p-sm" style="margin-top:.4em"><b>« Or numérique »</b><br>Offre plafonnée à 21 M. PoW : ASIC (~1 ZH/s), 1 bloc / 10 min.</p>
          </div>
          <div class="glass glass-indigo">
            <div class="h3" style="color:var(--lilac)">Ethereum</div>
            <p class="p-sm" style="margin-top:.4em"><b>Contrats intelligents</b><br>Preuve d'enjeu (PoS) depuis 2022 : ~865 000 validateurs, ~43,7 M ETH bloqués (oct. 2026).</p>
          </div>
          <div class="glass glass-teal">
            <div class="h3" style="color:var(--teal)">Stablecoins</div>
            <p class="p-sm" style="margin-top:.4em"><b>USDT, USDC</b><br>Adossés au dollar (1 = 1 $). Encadrés par MiCA (UE) et GENIUS Act (USA, 2025).</p>
          </div>
          <div class="glass glass-accent">
            <div class="h3" style="color:var(--verm)">MNBC</div>
            <p class="p-sm" style="margin-top:.4em"><b>Monnaie d'État</b><br>e-CNY, euro numérique : émise et contrôlée par une banque centrale. Centralisée.</p>
          </div>
        </div>
      </div>`
  },
  // 26
  {
    chap: '03 · ÉCOSYSTÈME',
    title: 'Chiffres 2026 & Contexte Tunisien',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 26 :</b> Chiffres clés fin 2026, position de la BCT en Tunisie et reconversion énergétique vers l\'IA.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="kick rv">03 · CHIFFRES 2026 &amp; TUNISIE</div>
          <h2 class="h2 rv d1">Le monde crypto fin 2026 et le cadre tunisien</h2>
          <div class="grid-2 rv d2" style="margin-top:.8em">
            <div class="glass"><div class="h3" style="color:var(--must)">~977 800</div><p class="p-sm">Blocs dans la chaîne (nov. 2026)</p></div>
            <div class="glass"><div class="h3" style="color:var(--verm)">3,125 BTC</div><p class="p-sm">Subvention par bloc (4e halving)</p></div>
            <div class="glass"><div class="h3" style="color:var(--teal)">~1 ZH/s</div><p class="p-sm">Puissance de calcul du réseau</p></div>
            <div class="glass"><div class="h3" style="color:var(--indigo)">145 000 Md</div><p class="p-sm">Indice de difficulté (~65 000 $/BTC)</p></div>
          </div>
          <div class="glass glass-accent rv d3" style="margin-top:.8em">
            <div class="h3">🇹🇳 Situation en Tunisie (BCT &amp; Régulation)</div>
            <p class="p-sm" style="margin-top:.3em">• La BCT rappelle que les crypto-actifs n'ont pas le statut juridique d'une monnaie.<br>
            • Le projet de nouveau code des changes prévoit de les encadrer (Loi 2015, CTAF).<br>
            • <b>Tendance 2026 :</b> les mineurs reconvertissent leurs sites électriques vers les datacenters IA.</p>
          </div>
        </div>
      </div>`
  },
  // 27
  {
    chap: '03 · ÉCOSYSTÈME',
    title: 'Sécurité des SI : Grille DICP (Graphique 3D)',
    scene: 'dicp_3d',
    light: false,
    note: '<b>Planche 27 :</b> Le protocole Bitcoin excelle en Disponibilité, Intégrité et Preuve, mais le maillon faible reste l\'usage humain (barres corail en 3D).',
    html: `
      <div class="pad">
        <div class="split-left shade" style="width:41%">
          <div class="kick rv">03 · SÉCURITÉ DES SI (GRAPHIQUE 3D)</div>
          <h2 class="h2 rv d1">La blockchain évaluée avec la grille DICP</h2>
          <div class="glass rv d2" style="margin-top:.8em">
            <div style="margin-bottom:.6em">
              <div class="p-sm"><b>Disponibilité</b> · Protocole 9.5 vs Usage 6.0 <span class="cap">(0 SPOF vs éclipse)</span></div>
              <div class="bar"><i style="--w:95%;--c:var(--teal)"></i></div>
            </div>
            <div style="margin-bottom:.6em">
              <div class="p-sm"><b>Intégrité</b> · Protocole 9.8 vs Usage 6.5 <span class="cap">(SHA-256 vs attaque 51%)</span></div>
              <div class="bar"><i style="--w:98%;--c:var(--teal)"></i></div>
            </div>
            <div style="margin-bottom:.6em">
              <div class="p-sm"><b>Confidentialité</b> · Protocole 5.5 vs Usage 4.0 <span class="cap">(Pseudonymat, flux publics)</span></div>
              <div class="bar"><i style="--w:55%;--c:var(--must)"></i></div>
            </div>
            <div>
              <div class="p-sm"><b>Preuve</b> · Protocole 9.8 vs Usage 4.5 <span class="cap">(Signature vs vol de graine)</span></div>
              <div class="bar"><i style="--w:98%;--c:var(--teal)"></i></div>
            </div>
          </div>
          <div class="chart3d-legend rv d3">
            <span><i class="leg-dot" style="background:var(--teal)"></i>Protocole Bitcoin (code &amp; crypto)</span>
            <span><i class="leg-dot" style="background:var(--verm)"></i>Usage &amp; Humain (clés, plateformes)</span>
          </div>
        </div>
      </div>`
  },
  // 28
  {
    chap: '04 · CODE NODE.JS',
    title: 'Chapitre 04 — Anatomie & Exécution du Code Node.js',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 28 :</b> Ouverture de la Partie 4 : passage au code réel de blockchain discovery.',
    html: `
      <div class="pad">
        <div class="split-left shade">
          <div class="big rv" style="color:var(--indigo)">04</div>
          <h2 class="h1 rv d1">Anatomie &amp; Exécution <br><span class="ser" style="color:var(--teal)">du Code Node.js</span></h2>
          <p class="p rv d2" style="margin-top:1em">Décortiquer <i>« blockchain discovery »</i> ligne par ligne, de SHA-256 au bloc Genesis.</p>
        </div>
      </div>`
  },
  // 29
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Empreinte SHA-256 (hash.js)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 29 :</b> Expliquer que Node.js hache des octets binaires (Buffer) et non des chaînes brutes.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">04 · CODE : EMPREINTE SHA-256</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Le module crypto et la fonction <code class="mono">hash(buffer)</code></h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.78em">
            <div class="code-head"><span>hash.js — Node.js (blockchain discovery, p. 7)</span><span>32 octets</span></div>
<span class="kw">var</span> crypto = <span class="fn">require</span>(<span class="str">'crypto'</span>); <span class="cm">// Module natif Node.js</span><br>
<span class="kw">var</span> <span class="fn">hash</span> = <span class="kw">function</span>(buffer) { <span class="cm">// Prend un Buffer binaire</span><br>
&nbsp;&nbsp;<span class="kw">var</span> f = crypto.<span class="fn">createHash</span>(<span class="str">'sha256'</span>); <span class="cm">// Initialise SHA-256</span><br>
&nbsp;&nbsp;<span class="kw">var</span> h = f.<span class="fn">update</span>(buffer); <span class="cm">// Injecte les octets</span><br>
&nbsp;&nbsp;<span class="kw">return</span> h.<span class="fn">digest</span>(); <span class="cm">// Retourne 32 octets (256 bits)</span><br>
};<br><br>
&gt; <span class="kw">var</span> message = <span class="kw">new</span> <span class="fn">Buffer</span>(<span class="str">'hello world'</span>);<br>
&gt; message.<span class="fn">toString</span>(<span class="str">'hex'</span>);<br>
<span class="str">'68656c6c6f20776f726c64'</span> <span class="cm">// 11 octets ASCII en hex</span><br>
&gt; <span class="kw">var</span> hashCode = <span class="fn">hash</span>(message);<br>
&gt; hashCode.<span class="fn">toString</span>(<span class="str">'hex'</span>);<br>
<span class="str">'b94d27b9934d3e08a52e52d7da7dabfa...'</span> <span class="cm">// 64 car. hex = 256 bits</span>
          </div>
          <div class="glass glass-teal" style="display:flex;flex-direction:column;justify-content:center;gap:.8em">
            <div class="h3" style="color:var(--teal)">Comment ça fonctionne ?</div>
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b>Entrée binaire :</b> la fonction ne hache pas une chaîne de texte brute mais un <code class="mono">Buffer</code> d'octets.</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b>Pipeline :</b> <code class="mono">createHash('sha256') → update(buffer) → digest()</code> produit un <code class="mono">Buffer</code> de 32 octets.</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">3</div><div class="p-sm"><b>Note moderne :</b> en Node.js ≥ 18, <code class="mono">new Buffer()</code> est remplacé par <code class="mono">Buffer.from('hello world')</code>, avec le même résultat exact.</div></div>
          </div>
        </div>
      </div>`
  },
  // 30
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Encodage Little-Endian vs Big-Endian',
    scene: 'endian_3d',
    light: false,
    note: '<b>Planche 30 :</b> Regardez les 4 octets 3D à droite basculer entre Big-Endian (00 00 03 E8) et Little-Endian (E8 03 00 00).',
    html: `
      <div class="pad">
        <div class="split-left shade" style="width:45%">
          <div class="kick rv">04 · CODE : ENCODAGE BINAIRE</div>
          <h2 class="h2 rv d1">Little-Endian vs Big-Endian : <code class="mono">numberToInt32LE(n)</code></h2>
          <div class="code-box rv d2" style="margin-top:.7em;font-size:.78em">
            <div class="code-head"><span>numberToInt32LE.js (p. 8)</span><span>1000 = 0x03E8</span></div>
<span class="kw">var</span> <span class="fn">numberToInt32LE</span> = <span class="kw">function</span>(n) {<br>
&nbsp;&nbsp;<span class="kw">var</span> buffer = <span class="kw">new</span> <span class="fn">Buffer</span>(<span class="num">4</span>); <span class="cm">// 4 octets = 32 bits</span><br>
&nbsp;&nbsp;buffer.<span class="fn">writeUInt32LE</span>(n, <span class="num">0</span>); <span class="cm">// Écrit en Little-Endian</span><br>
&nbsp;&nbsp;<span class="kw">return</span> buffer;<br>
};<br>
&gt; <span class="fn">numberToInt32LE</span>(<span class="num">1000</span>).<span class="fn">toString</span>(<span class="str">'hex'</span>)<br>
<span class="str">'e8030000'</span> <span class="cm">// 1000 = 0x03E8 inversé</span>
          </div>
          <div class="glass glass-must rv d3" style="margin-top:.8em">
            <div class="h3" style="color:var(--must)">Exécution : concaténer message + nonce avant hachage</div>
            <p class="p-sm" style="margin-top:.3em"><code class="mono">Buffer.concat([message, nonce])</code> colle les 4 octets <code class="mono">e8030000</code> après <code class="mono">'hello world'</code>.</p>
            <div class="code-box" style="margin-top:.4em;font-size:.72em">hash(Buffer.concat([message, nonce])).toString('hex')<br>→ <span class="str">'51b2583117a8e0c8551883127bba6bdc3fe6603ac58ce4ad5c1c2a6def9be485'</span></div>
          </div>
        </div>
      </div>`
  },
  // 31
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Affichage Bitcoin (toReverseHexaNotation)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 31 :</b> Pourquoi inverser les octets pour afficher les zéros de la preuve de travail au début.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">04 · CODE : AFFICHAGE BITCOIN</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Inverser les octets : <code class="mono">toReverseHexaNotation()</code></h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.78em">
            <div class="code-head"><span>toReverseHexaNotation.js (p. 10)</span><span>[0x0e, 0, 0, 0] → '0000000e'</span></div>
Buffer.prototype.<span class="fn">toReverseHexaNotation</span> = <span class="kw">function</span>() {<br>
&nbsp;&nbsp;<span class="kw">var</span> hexa = <span class="str">''</span>;<br>
&nbsp;&nbsp;<span class="kw">for</span> (<span class="kw">var</span> i = <span class="kw">this</span>.length - <span class="num">1</span>; i &gt;= <span class="num">0</span>; i--) { <span class="cm">// De la fin au début</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">var</span> digits = <span class="kw">this</span>[i].<span class="fn">toString</span>(<span class="num">16</span>); <span class="cm">// Octet en base 16</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;hexa += (<span class="str">'0'</span> + digits).<span class="fn">slice</span>(-<span class="num">2</span>); <span class="cm">// Padding sur 2 car.</span><br>
&nbsp;&nbsp;}<br>
&nbsp;&nbsp;<span class="kw">return</span> hexa;<br>
};<br><br>
<span class="cm">// Exemple sur 4 octets (nonce = 14) :</span><br>
<span class="cm">// Buffer brut LE : [0x0e, 0x00, 0x00, 0x00]</span><br>
<span class="cm">// toReverseHexaNotation() → '0000000e' (Big-Endian lisible)</span>
          </div>
          <div class="glass glass-indigo" style="display:flex;flex-direction:column;justify-content:center;gap:.8em">
            <div class="h3" style="color:var(--lilac)">Pourquoi inverser les octets ?</div>
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b>Convention Bitcoin :</b> les nombres 32 et 256 bits circulent en Little-Endian dans le protocole, mais les humains et explorateurs les lisent avec les zéros en tête (Big-Endian).</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b>Astuce <code class="mono">slice(-2)</code> :</b> si un octet vaut 14 (<code class="mono">'e'</code>), <code class="mono">'0' + 'e'</code> donne <code class="mono">'0e'</code>. S'il vaut 255 (<code class="mono">'ff'</code>), <code class="mono">'0ff'.slice(-2)</code> donne <code class="mono">'ff'</code>.</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">3</div><div class="p-sm"><b>Résultat :</b> les zéros de la preuve de travail apparaissent bien au début de la chaîne hexadécimale.</div></div>
          </div>
        </div>
      </div>`
  },
  // 32
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Preuve de travail (Mini-Mineur Live)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 32 :</b> Exécutez le vrai algorithme calculateProofOfWork directement dans le navigateur !',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">04 · CODE : PREUVE DE TRAVAIL</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Le moteur de minage : <code class="mono">calculateProofOfWork(proof, message)</code></h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.76em">
            <div class="code-head"><span>calculateProofOfWork.js (p. 10)</span><span>Boucle d'essais</span></div>
<span class="kw">var</span> <span class="fn">calculateProofOfWork</span> = <span class="kw">function</span>(proof, message) {<br>
&nbsp;&nbsp;<span class="kw">var</span> len = proof.length; <span class="cm">// Nb de '0' attendus</span><br>
&nbsp;&nbsp;<span class="kw">for</span> (<span class="kw">var</span> nonce = <span class="num">0</span>; ; nonce++) { <span class="cm">// Boucle infinie</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">var</span> nonceLE = <span class="fn">numberToInt32LE</span>(nonce);<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">var</span> hashCode = <span class="fn">hash</span>(Buffer.<span class="fn">concat</span>([message, nonceLE]));<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">var</span> result = hashCode.<span class="fn">toReverseHexaNotation</span>();<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">if</span> (result.<span class="fn">substr</span>(<span class="num">0</span>, len) == proof) <span class="kw">return</span> nonceLE;<br>
&nbsp;&nbsp;}<br>
};<br><br>
&gt; <span class="kw">var</span> nonce = <span class="fn">calculateProofOfWork</span>(<span class="str">'00'</span>, message);<br>
&gt; nonce.<span class="fn">toString</span>(<span class="str">'hex'</span>); <span class="cm">// '0e000000' (nonce = 14)</span><br>
<span class="str">'003a669f5c15dd75046bae1661f6a7326bbb80ec217080bff5c97286dc03d7c6'</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:.8em">
            <div class="glass">
              <div class="h3" style="color:var(--must);margin-bottom:.4em">Trace d'exécution (<code class="mono">'00'</code>)</div>
              <p class="p-sm">• <b>Itération 0..13 :</b> les empreintes ne commencent pas par <code class="mono">'00'</code>, la boucle continue.<br>
              • <b>Itération 14 :</b> <code class="mono">numberToInt32LE(14) = 0e000000</code>. Le hash inversé vaut <code class="mono">003a669f…</code><br>
              • <b>Condition vraie :</b> <code class="mono">result.substr(0, 2) == '00'</code> → retour immédiat !<br>
              • <b>Vérification :</b> instantanée en 1 seul appel à <code class="mono">hash()</code>.</p>
            </div>
            <div class="glass glass-teal">
              <div style="display:flex;gap:.6em;align-items:center;flex-wrap:wrap">
                <button class="btn-action teal" onclick="App.runLiveMiner('00')">⛏️ Miner '00'</button>
                <button class="btn-action" onclick="App.runLiveMiner('000')">⛏️ Miner '000'</button>
                <span class="p-sm">Message : <code class="mono">"hello world"</code></span>
              </div>
              <div class="live-out" id="miner-out">Cliquez sur un bouton pour lancer le minage JS en direct…</div>
            </div>
          </div>
        </div>
      </div>`
  },
  // 33
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Benchmark réel testProofOfWork(message, 5)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 33 :</b> Chaque zéro hexa ajouté multiplie l\'effort moyen par 16.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">04 · CODE : BENCHMARK RÉEL</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Mesurer le coût CPU : <code class="mono">testProofOfWork(message, 5)</code></h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.78em">
            <div class="code-head"><span>testProofOfWork.js (p. 11)</span><span>+1 zéro = ×16</span></div>
<span class="kw">var</span> <span class="fn">testProofOfWork</span> = <span class="kw">function</span>(message, loops) {<br>
&nbsp;&nbsp;<span class="kw">var</span> proof = <span class="str">'0'</span>;<br>
&nbsp;&nbsp;<span class="kw">for</span> (<span class="kw">var</span> i = <span class="num">0</span>; i &lt; loops; i++) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">var</span> t1 = Date.<span class="fn">now</span>();<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">var</span> nonce = <span class="fn">calculateProofOfWork</span>(proof, message);<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">var</span> t2 = Date.<span class="fn">now</span>();<br>
&nbsp;&nbsp;&nbsp;&nbsp;console.<span class="fn">log</span>(<span class="str">'hash:'</span>, ..., <span class="str">'elapsedTime:'</span>, t2 - t1);<br>
&nbsp;&nbsp;&nbsp;&nbsp;proof += <span class="str">'0'</span>; <span class="cm">// +1 zéro hexa = ×16 plus dur</span><br>
&nbsp;&nbsp;}<br>
};
          </div>
          <div style="display:flex;flex-direction:column;gap:.8em">
            <div class="code-box" style="font-size:.78em">
              <div class="code-head"><span>Sortie console réelle (&gt; testProofOfWork(message, 5))</span><span>Node.js</span></div>
proof=<span class="str">'0'</span>     nonce=<span class="num">0000000e</span>   elapsedTime: <span class="fn">0 ms</span><br>
proof=<span class="str">'00'</span>    nonce=<span class="num">0000000e</span>   elapsedTime: <span class="fn">1 ms</span><br>
proof=<span class="str">'000'</span>   nonce=<span class="num">00001f0a</span>   elapsedTime: <span class="fn">254 ms</span><br>
proof=<span class="str">'0000'</span>  nonce=<span class="num">0000fca8</span>   elapsedTime: <span class="fn">1486 ms</span><br>
proof=<span class="str">'00000'</span> nonce=<span class="num">0008e973</span>   elapsedTime: <span class="num">12241 ms</span>
            </div>
            <div class="glass glass-accent">
              <div class="h3" style="color:var(--verm)">Observation clé de l'exécution</div>
              <p class="p-sm" style="margin-top:.3em">Chaque <code class="mono">'0'</code> hexadécimal ajouté multiplie l\'effort moyen par <b>16</b> (4 bits). Passer de 2 zéros (1 ms) à 5 zéros (12,2 secondes) nécessite déjà <b>584 051 essais</b> (<code class="mono">0x0008e973</code>) sur <code class="mono">'hello world'</code>.</p>
            </div>
          </div>
        </div>
      </div>`
  },
  // 34
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Cible & Difficulté (bits)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 34 :</b> Décodage du champ compact bits (32 bits OpenSSL) et calcul de l\'indice de difficulté.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">04 · CODE : CIBLE &amp; DIFFICULTÉ</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Décoder le champ compact <code class="mono">bits</code> (32 bits) et la difficulté</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.76em">
            <div class="code-head"><span>target_decode.js (blockchain discovery, p. 11)</span><span>0x04012345</span></div>
<span class="kw">var</span> bits = <span class="num">0x04012345</span>; <span class="cm">// Format compact OpenSSL</span><br>
<span class="kw">var</span> sign = (bits &amp; <span class="num">0x00800000</span>) &gt;&gt; <span class="num">24</span>; <span class="cm">// 24e bit = signe</span><br>
<span class="kw">var</span> exponent = (bits &amp; <span class="num">0xFF000000</span>) &gt;&gt; <span class="num">24</span>; <span class="cm">// Octet fort = 0x04</span><br>
<span class="kw">var</span> mantissa = (bits &amp; <span class="num">0x007FFFFF</span>); <span class="cm">// 23 bits = 0x012345</span><br>
<span class="kw">var</span> target = (Math.<span class="fn">pow</span>(-<span class="num">1</span>, sign) * mantissa)<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;&lt; (<span class="num">8</span> * (exponent - <span class="num">3</span>)); <span class="cm">// Décalage d'octets</span><br><br>
&gt; target.<span class="fn">toString</span>(<span class="num">16</span>); <span class="cm">// '1234500'</span><br><br>
<span class="cm">// Cible maximale (difficulté = 1, bloc Genesis) :</span><br>
<span class="cm">// bits = 0x1d00ffff</span><br>
<span class="cm">// 0x00000000FFFF00000000000000000000000000000000...</span>
          </div>
          <div class="glass glass-indigo" style="display:flex;flex-direction:column;justify-content:center;gap:.8em">
            <div class="h3" style="color:var(--lilac)">Calcul de l\'indice de difficulté</div>
            <p class="p-sm">Bitcoin ne demande plus « N zéros », mais une empreinte numérique <b>≤ cible</b>. L'indice de difficulté est le rapport entre la cible minimale (<code class="mono">0x1d00ffff</code>) et la cible courante :</p>
            <div class="code-box" style="font-size:.8em">
              0x00000000FFFF0000…<br>
              / 0x00000000000404CB…<br>
              = <span class="num">16 307.42</span>
            </div>
            <p class="p-sm">Plus l'indice est grand, plus la cible est petite et difficile à atteindre.</p>
          </div>
        </div>
      </div>`
  },
  // 35
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Sérialisation des 80 octets',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 35 :</b> Assemblage exact des 80 octets (160 caractères hexadécimaux) de l\'en-tête.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">04 · CODE : SÉRIALISATION</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Assembler les 80 octets d'un bloc : <code class="mono">serializeHeader(header)</code></h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.73em">
            <div class="code-head"><span>serializeHeader.js (p. 13)</span><span>80 octets exacts</span></div>
<span class="kw">var</span> <span class="fn">serializeHeader</span> = <span class="kw">function</span>(header) {<br>
&nbsp;&nbsp;<span class="kw">var</span> buffers = [];<br>
&nbsp;&nbsp;buffers.<span class="fn">push</span>(<span class="fn">numberToInt32LE</span>(header.version)); <span class="cm">// 4 o</span><br>
&nbsp;&nbsp;buffers.<span class="fn">push</span>(<span class="fn">hexaNotationToInt256LE</span>(header.previousBlockHash)); <span class="cm">// 32 o</span><br>
&nbsp;&nbsp;buffers.<span class="fn">push</span>(<span class="fn">hexaNotationToInt256LE</span>(header.merkleRootHash)); <span class="cm">// 32 o</span><br>
&nbsp;&nbsp;buffers.<span class="fn">push</span>(<span class="fn">dateToInt32LE</span>(header.time)); <span class="cm">// 4 o</span><br>
&nbsp;&nbsp;buffers.<span class="fn">push</span>(<span class="fn">numberToInt32LE</span>(header.bits)); <span class="cm">// 4 o</span><br>
&nbsp;&nbsp;buffers.<span class="fn">push</span>(<span class="fn">numberToInt32LE</span>(header.nonce)); <span class="cm">// 4 o</span><br>
&nbsp;&nbsp;<span class="kw">return</span> Buffer.<span class="fn">concat</span>(buffers); <span class="cm">// Total = 80 octets</span><br>
};<br>
<span class="kw">var</span> <span class="fn">dateToInt32LE</span> = (d) =&gt; <span class="fn">numberToInt32LE</span>(d.<span class="fn">getTime</span>() / <span class="num">1000</span>);<br>
<span class="kw">var</span> <span class="fn">hexaNotationToInt256LE</span> = <span class="kw">function</span>(hexa) {<br>
&nbsp;&nbsp;<span class="kw">var</span> bytes = <span class="kw">new</span> <span class="fn">Array</span>(<span class="num">32</span>);<br>
&nbsp;&nbsp;<span class="kw">for</span> (<span class="kw">var</span> i=<span class="num">0</span>, j=<span class="num">31</span>; i&lt;hexa.length; i+=<span class="num">2</span>, j--)<br>
&nbsp;&nbsp;&nbsp;&nbsp;bytes[j] = <span class="fn">parseInt</span>(hexa[i] + hexa[i+<span class="num">1</span>], <span class="num">16</span>);<br>
&nbsp;&nbsp;<span class="kw">return</span> <span class="kw">new</span> <span class="fn">Buffer</span>(bytes);<br>
};
          </div>
          <div class="glass glass-teal" style="display:flex;flex-direction:column;justify-content:center;gap:.8em">
            <div class="h3" style="color:var(--teal)">Découpage des 80 octets</div>
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b>4 + 32 + 32 + 4 + 4 + 4 = 80 octets</b> exactement (soit 160 caractères hexadécimaux).</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><code class="mono">dateToInt32LE</code> : divise les millisecondes JS par 1000 pour obtenir le timestamp Unix en secondes.</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">3</div><div class="p-sm"><code class="mono">hexaNotationToInt256LE</code> : lit la chaîne hexadécimale par paires de caractères et remplit le tableau à l'envers (<code class="mono">j = 31 → 0</code>).</div></div>
          </div>
        </div>
      </div>`
  },
  // 36
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Double SHA-256 sur le vrai Bloc 125 552',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 36 :</b> Vérification sur le bloc historique 125 552 (mai 2011) : 16 zéros en tête !',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">04 · CODE : EXÉCUTION RÉELLE</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Double SHA-256 sur le vrai Bloc 125 552 (mai 2011)</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.72em">
            <div class="code-head"><span>block_125552.js — Exécution complète (p. 13–14)</span><span>Mai 2011</span></div>
<span class="kw">var</span> header = {<br>
&nbsp;&nbsp;version: <span class="num">1</span>,<br>
&nbsp;&nbsp;previousBlockHash: <span class="str">'00000000000008a3a41b85b8b29ad444def299fee21793cd8b9e567eab02cd81'</span>,<br>
&nbsp;&nbsp;merkleRootHash:    <span class="str">'2b12fcf1b09288fcaff797d71e950e71ae42b91e8bdb2304758dfcffc2b620e3'</span>,<br>
&nbsp;&nbsp;time: <span class="kw">new</span> <span class="fn">Date</span>(<span class="str">'Sat May 21 2011 17:26:31 GMT+0000 (UTC)'</span>),<br>
&nbsp;&nbsp;bits: <span class="num">440711666</span>, nonce: <span class="num">2504433986</span><br>
};<br><br>
&gt; <span class="fn">serializeHeader</span>(header).<span class="fn">toString</span>(<span class="str">'hex'</span>);<br>
<span class="str">'0100000081cd02ab7e569e8bcd9317e2fe99f2de44d49ab2b8851ba4a308000000000000e320b6c2fffc8d75...'</span><br><br>
&gt; <span class="kw">var</span> hashcode = <span class="fn">hash</span>( <span class="fn">hash</span>( <span class="fn">serializeHeader</span>(header) ) );<br>
&gt; hashcode.<span class="fn">toReverseHexaNotation</span>();<br>
<span class="fn">'00000000000000001e8d6829a8a21adc5d38d0a473b144b6765798e61f98bd1d'</span> <span class="cm">// 16 zéros !</span>
          </div>
          <div class="glass glass-teal" style="display:flex;flex-direction:column;justify-content:center;gap:.8em">
            <div class="h3" style="color:var(--teal)">Pourquoi un double hachage <code class="mono">hash(hash(...))</code> ?</div>
            <p class="p-sm">Pour des raisons historiques et par prévention contre certaines attaques d'extension de longueur.</p>
            <p class="p-sm">Le résultat correspond <b>octet pour octet</b> à l'empreinte officielle du bloc 125 552 sur tous les explorateurs Bitcoin (<code class="mono">16 zéros</code> en tête).</p>
          </div>
        </div>
      </div>`
  },
  // 37
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Le Bloc Genesis (Vérification Live)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 37 :</b> Cliquez sur le bouton pour recalculer en direct le vrai double SHA-256 du Bloc Genesis (3 janv. 2009) dans votre navigateur !',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">04 · CODE : LE BLOC GENESIS</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Recalculer l'empreinte historique du Bloc 0 (3 janv. 2009)</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.72em">
            <div class="code-head"><span>genesis.js — Le tout premier bloc de Bitcoin (p. 14)</span><span>Bloc 0</span></div>
<span class="kw">var</span> header = {<br>
&nbsp;&nbsp;version: <span class="num">1</span>,<br>
&nbsp;&nbsp;previousBlockHash: <span class="str">'0000000000000000000000000000000000000000000000000000000000000000'</span>,<br>
&nbsp;&nbsp;merkleRootHash:    <span class="str">'4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b'</span>,<br>
&nbsp;&nbsp;time: <span class="kw">new</span> <span class="fn">Date</span>(<span class="str">'Sat Jan 03 2009 18:15:05 GMT+0000 (UTC)'</span>),<br>
&nbsp;&nbsp;bits: <span class="num">0x1d00ffff</span>, <span class="cm">// Difficulté 1</span><br>
&nbsp;&nbsp;nonce: <span class="num">2083236893</span> <span class="cm">// Nonce trouvé par Satoshi</span><br>
};<br><br>
&gt; <span class="kw">var</span> hashcode = <span class="fn">hash</span>( <span class="fn">hash</span>( <span class="fn">serializeHeader</span>(header) ) );<br>
&gt; hashcode.<span class="fn">toReverseHexaNotation</span>();<br>
<span class="fn">'000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f'</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:.8em;justify-content:center">
            <div class="glass">
              <div class="h3" style="color:var(--must)">Vérification du TP (Étape 4)</div>
              <p class="p-sm" style="margin-top:.3em">En exécutant ce script avec Node.js, on retrouve exactement l'empreinte <code class="mono">000000000019d668…8ce26f</code> (10 zéros) visible sur tous les explorateurs Bitcoin (<code class="mono">mempool.space</code>).</p>
            </div>
            <div class="glass glass-must">
              <button class="btn-action" onclick="App.verifyGenesis()">🔐 Vérifier le Bloc Genesis (Double SHA-256)</button>
              <div class="live-out" id="genesis-out">Cliquez pour exécuter le double SHA-256 sur les 80 octets du Bloc 0…</div>
            </div>
          </div>
        </div>
      </div>`
  },
  // 38
  {
    chap: '04 · CODE NODE.JS',
    title: 'Code : Tenter une fraude (Nonce +1 & mini_chaine.js)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 38 :</b> Preuve par le code qu\'altérer 1 seul bit ou 1 seul montant invalide toute la chaîne.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">04 · CODE : TENTER UNE FRAUDE</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Altérer le nonce ou un montant casse la chaîne : <code class="mono">Chaîne valide ? false</code></h2>
        <div class="grid-2 rv d2">
          <div class="glass glass-accent">
            <div class="h3" style="color:var(--verm)">Test 5a : Modifier le nonce (+1)</div>
            <p class="p-sm" style="margin-top:.4em">Si on change <code class="mono">nonce: 2504433986</code> en <code class="mono">2504433987</code> sur le bloc 125 552, l'empreinte perd instantanément ses 16 zéros en tête.</p>
            <div class="code-box" style="margin-top:.7em;font-size:.8em">
              <div class="code-head"><span>Résultat</span><span>REJETÉ</span></div>
nonce: <span class="num">2504433987</span> <span class="cm">// +1 seulement</span><br>
hash : <span class="str">'8f4c12a9...'</span> <span class="cm">// Plus aucun zéro !</span><br>
<span class="cm">// → Bloc REJETÉ par le réseau</span>
            </div>
          </div>
          <div class="glass glass-accent">
            <div class="h3" style="color:var(--verm)">Test 5b : <code class="mono">node mini_chaine.js</code></div>
            <p class="p-sm" style="margin-top:.4em">La mini-chaîne mine 4 blocs (Alice, Bob, Carole), puis falsifie le bloc 1 en remplaçant « 250 » par « 2500 ».</p>
            <div class="code-box" style="margin-top:.7em;font-size:.8em">
              <div class="code-head"><span>Sortie mini_chaine.js</span><span>Chaîne cassée</span></div>
Bloc 1 modifié : <span class="num">250</span> → <span class="num">2500</span><br>
Chaîne valide ? <span class="kw">false</span> <span class="cm">// Lien 1→2 rompu</span><br>
<span class="cm">// Pour tricher : re-miner 1, 2, 3...</span>
            </div>
          </div>
        </div>
        <div class="rv d3" style="margin-top:1em;text-align:center">
          <div class="stamp" style="--c:var(--rose)">CHAÎNE VALIDE ? FALSE — BLOC REJETÉ</div>
        </div>
      </div>`
  },
  // 49
  {
    chap: '05 · PROJET RUST',
    title: 'Chapitre 05 — Implémentation en Rust « blockchain_tp »',
    scene: 'rust_architecture_3d',
    light: false,
    note: '<b>Planche 49 :</b> Ouverture de la Partie 5 : présentation du projet Rust personnel blockchain_tp. Faites pivoter la constellation 3D des 6 modules à droite !',
    html: `
      <div class="pad">
        <div class="split-left shade" style="width:43%">
          <div class="big rv" style="color:#fb923c">05</div>
          <h2 class="h1 rv d1">Implémentation en Rust <br><span class="ser" style="color:var(--must)">« blockchain_tp »</span></h2>
          <p class="p rv d2" style="margin-top:.9em">Architecture modulaire, logique mémoire sûre et exécution native en mode <code class="mono">--release</code>.</p>
          <div class="glass glass-accent rv d3" style="margin-top:1.1em;border-left-color:#fb923c">
            <p class="p-sm">Projet complet de <b>Hassen Achour</b> : <code class="mono">Cargo.toml</code>, 6 modules <code class="mono">src/*.rs</code> et sortie <code class="mono">cargo run --release</code>.</p>
          </div>
        </div>
      </div>`
  },
  // 50
  {
    chap: '05 · PROJET RUST',
    title: 'Arborescence de blockchain_tp et Cargo.toml',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 50 :</b> Structure complète du projet Cargo et avantages de la séparation en 6 modules Rust.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">05 · PROJET RUST : STRUCTURE</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Arborescence de <code class="mono">blockchain_tp</code> et configuration Cargo</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.75em">
            <div class="code-head"><span>Arborescence — blockchain_tp/</span><span>6 modules</span></div>
blockchain_tp/ <span class="cm">// Racine du projet Cargo</span><br>
├── <span class="fn">Cargo.toml</span> <span class="cm">// Métadonnées + dépendance sha2</span><br>
├── Cargo.lock <span class="cm">// Versions figées des crates</span><br>
├── src/ <span class="cm">// Code source modulaire (6 fichiers)</span><br>
│   ├── <span class="str">main.rs</span> <span class="cm">// Orchestrateur &amp; 6 démos</span><br>
│   ├── <span class="str">hash.rs</span> <span class="cm">// SHA-256, SHA-256d, hex &amp; LE</span><br>
│   ├── <span class="str">pow.rs</span> <span class="cm">// Preuve de travail &amp; chrono</span><br>
│   ├── <span class="str">target.rs</span> <span class="cm">// Décodage bits, cible &amp; difficulté</span><br>
│   ├── <span class="str">header.rs</span> <span class="cm">// En-tête 80 octets &amp; serialize()</span><br>
│   └── <span class="str">chain.rs</span> <span class="cm">// Block, mine(), verify_chain()</span><br>
└── target/release/<br>
    └── <span class="num">blockchain_tp.exe</span> <span class="cm">// Exécutable natif Windows</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:.8em">
            <div class="code-box" style="font-size:.76em">
              <div class="code-head"><span>Cargo.toml</span><span>Rust 2021</span></div>
[package]<br>
name = <span class="str">"blockchain_tp"</span><br>
version = <span class="str">"0.1.0"</span><br>
edition = <span class="str">"2021"</span> <span class="cm">// Règles Rust 2021</span><br><br>
[dependencies]<br>
sha2 = <span class="str">"0.10"</span> <span class="cm">// Crate cryptographique SHA-2</span>
            </div>
            <div class="glass glass-must">
              <div class="h3" style="color:var(--must);margin-bottom:.4em">Pourquoi cette architecture modulaire ?</div>
              <p class="p-sm">• <b>Séparation claire :</b> chaque couche (hash, PoW, cible, en-tête, chaîne) est isolée dans son propre module.<br>
              • <b>Zéro allocation inutile :</b> tableaux fixes <code class="mono">[u8; 32]</code> sur la pile, idéal pour le minage intensif.<br>
              • <b>Compilation <code class="mono">--release</code> :</b> optimisations LLVM pour des millions de hachages/sec.</p>
            </div>
          </div>
        </div>
      </div>`
  },
  // 41
  {
    chap: '05 · PROJET RUST',
    title: 'Module Rust : src/hash.rs',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 41 :</b> Implémentation de SHA-256, du double hachage Bitcoin sha256d et des conversions Big/Little-Endian en Rust.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">05 · MODULE RUST : HASH</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em"><code class="mono">src/hash.rs</code> : SHA-256, double hachage et Little-Endian</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.73em">
            <div class="code-head"><span>src/hash.rs (28 lignes)</span><span>[u8; 32]</span></div>
<span class="kw">use</span> sha2::{Digest, Sha256};<br><br>
<span class="kw">pub fn</span> <span class="fn">sha256</span>(data: &amp;[u8]) -&gt; [u8; <span class="num">32</span>] {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let mut</span> h = Sha256::new();<br>
&nbsp;&nbsp;&nbsp;&nbsp;h.<span class="fn">update</span>(data);<br>
&nbsp;&nbsp;&nbsp;&nbsp;h.<span class="fn">finalize</span>().<span class="fn">into</span>() <span class="cm">// Retourne 32 octets fixes</span><br>
}<br>
<span class="kw">pub fn</span> <span class="fn">sha256d</span>(data: &amp;[u8]) -&gt; [u8; <span class="num">32</span>] {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">sha256</span>(&amp;<span class="fn">sha256</span>(data)) <span class="cm">// Double SHA-256 Bitcoin</span><br>
}<br>
<span class="kw">pub fn</span> <span class="fn">to_reverse_hex</span>(b: &amp;[u8]) -&gt; String {<br>
&nbsp;&nbsp;&nbsp;&nbsp;b.<span class="fn">iter</span>().<span class="fn">rev</span>().<span class="fn">map</span>(|x| <span class="fn">format!</span>(<span class="str">"{:02x}"</span>, x)).<span class="fn">collect</span>()<br>
}<br>
<span class="kw">pub fn</span> <span class="fn">hex_to_int256_le</span>(hexa: &amp;str) -&gt; [u8; <span class="num">32</span>] {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">assert_eq!</span>(hexa.<span class="fn">len</span>(), <span class="num">64</span>); <span class="cm">// 64 car. hex = 32 octets</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let mut</span> bytes = [<span class="num">0u8</span>; <span class="num">32</span>];<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">for</span> i <span class="kw">in</span> <span class="num">0</span>..<span class="num">32</span> {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;bytes[<span class="num">31</span> - i] = u8::<span class="fn">from_str_radix</span>(&amp;hexa[<span class="num">2</span>*i..<span class="num">2</span>*i+<span class="num">2</span>], <span class="num">16</span>).<span class="fn">expect</span>(...);<br>
&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;bytes<br>
}
          </div>
          <div class="glass glass-teal" style="display:flex;flex-direction:column;justify-content:center;gap:.75em">
            <div class="h3" style="color:var(--teal)">Logique &amp; Fonctionnement</div>
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b><code class="mono">[u8; 32]</code> :</b> type tableau fixe de 256 bits, copié efficacement sans tas (<i>stack-only</i>).</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b><code class="mono">sha256d</code> :</b> enchaîne deux hachages (<code class="mono">sha256(&amp;sha256(data))</code>) comme exigé par les blocs Bitcoin.</div></div>
            <div class="step-row"><div class="step-num">3</div><div class="p-sm"><b><code class="mono">to_reverse_hex</code> :</b> itère à l'envers (<code class="mono">.rev()</code>) pour afficher les zéros en tête (Big-Endian).</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">4</div><div class="p-sm"><b><code class="mono">hex_to_int256_le</code> :</b> vérifie la taille (64 hex) et écrit à l'index <code class="mono">31 - i</code> pour convertir en Little-Endian.</div></div>
          </div>
        </div>
      </div>`
  },
  // 42
  {
    chap: '05 · PROJET RUST',
    title: 'Module Rust : src/pow.rs',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 42 :</b> Optimisation du tampon unique en Rust et gain de vitesse ~6,4× face à Node.js.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">05 · MODULE RUST : PREUVE DE TRAVAIL</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em"><code class="mono">src/pow.rs</code> : Recherche du nonce et benchmark haute performance</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.73em">
            <div class="code-head"><span>src/pow.rs (32 lignes)</span><span>0..=u32::MAX</span></div>
<span class="kw">pub fn</span> <span class="fn">calculate_proof_of_work</span>(proof: &amp;str, message: &amp;[u8]) -&gt; [u8; <span class="num">4</span>] {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> n = message.<span class="fn">len</span>();<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let mut</span> buf = message.<span class="fn">to_vec</span>();<br>
&nbsp;&nbsp;&nbsp;&nbsp;buf.<span class="fn">extend_from_slice</span>(&amp;[<span class="num">0u8</span>; <span class="num">4</span>]); <span class="cm">// Réserve 4 octets</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">for</span> nonce <span class="kw">in</span> <span class="num">0</span>..=u32::MAX { <span class="cm">// Jusqu'à 4,29 milliards</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;buf[n..].<span class="fn">copy_from_slice</span>(&amp;nonce.<span class="fn">to_le_bytes</span>());<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">if</span> <span class="fn">to_reverse_hex</span>(&amp;<span class="fn">sha256</span>(&amp;buf)).<span class="fn">starts_with</span>(proof) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">return</span> nonce.<span class="fn">to_le_bytes</span>(); <span class="cm">// Retourne le nonce LE</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">panic!</span>(<span class="str">"aucun nonce trouvé sur 32 bits"</span>);<br>
}<br>
<span class="kw">pub fn</span> <span class="fn">test_proof_of_work</span>(message: &amp;[u8], loops: usize) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">for</span> i <span class="kw">in</span> <span class="num">1</span>..=loops {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> proof = <span class="str">"0"</span>.<span class="fn">repeat</span>(i); <span class="cm">// '0', '00', ..., '00000'</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> t1 = Instant::now(); <span class="cm">// Chronomètre précis</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> nonce = <span class="fn">calculate_proof_of_work</span>(&amp;proof, message);<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> elapsed = t1.<span class="fn">elapsed</span>().<span class="fn">as_millis</span>();<br>
&nbsp;&nbsp;&nbsp;&nbsp;}<br>
}
          </div>
          <div class="glass glass-must" style="display:flex;flex-direction:column;justify-content:center;gap:.8em">
            <div class="h3" style="color:var(--must)">Logique d'optimisation</div>
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b>Tampon unique :</b> <code class="mono">buf</code> est alloué une seule fois ; seuls les 4 derniers octets <code class="mono">buf[n..]</code> sont écrasés à chaque itération.</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b><code class="mono">to_le_bytes()</code> :</b> méthode native Rust qui encode instantanément <code class="mono">u32</code> en Little-Endian.</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">3</div><div class="p-sm"><b>Gain de vitesse :</b> pour <code class="mono">'00000'</code>, Rust (<code class="mono">--release</code>) met <b>1 899 ms</b> contre <b>12 241 ms</b> en Node.js (<b>~6,4× plus rapide !</b>).</div></div>
          </div>
        </div>
      </div>`
  },
  // 43
  {
    chap: '05 · PROJET RUST',
    title: 'Module Rust : src/target.rs',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 43 :</b> Décodage de bits en [u8; 32], comparaison 256 bits et facteur d\'ajustement borné [0.25, 4.0].',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">05 · MODULE RUST : CIBLE &amp; DIFFICULTÉ</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em"><code class="mono">src/target.rs</code> : Décodage de bits, vérification et ajustement</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.72em">
            <div class="code-head"><span>src/target.rs (32 lignes)</span><span>256 bits</span></div>
<span class="kw">pub fn</span> <span class="fn">bits_to_target</span>(bits: u32) -&gt; [u8; <span class="num">32</span>] {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> exponent = (bits &gt;&gt; <span class="num">24</span>) <span class="kw">as</span> i32; <span class="cm">// Octet fort</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> mantissa = bits &amp; <span class="num">0x007f_ffff</span>; <span class="cm">// 23 bits</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let mut</span> target = [<span class="num">0u8</span>; <span class="num">32</span>];<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">for</span> k <span class="kw">in</span> <span class="num">0</span>..<span class="num">3i32</span> {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> idx = <span class="num">31</span> - (exponent - <span class="num">3</span>) - k;<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">if</span> (<span class="num">0</span>..<span class="num">32</span>).<span class="fn">contains</span>(&amp;idx) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;target[idx <span class="kw">as</span> usize] = ((mantissa &gt;&gt; (<span class="num">8</span> * k)) &amp; <span class="num">0xff</span>) <span class="kw">as</span> u8;<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;target<br>
}<br>
<span class="kw">pub fn</span> <span class="fn">difficulty</span>(bits: u32) -&gt; f64 {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">target_to_f64</span>(&amp;<span class="fn">bits_to_target</span>(<span class="num">0x1d00ffff</span>)) / <span class="fn">target_to_f64</span>(&amp;<span class="fn">bits_to_target</span>(bits))<br>
}<br>
<span class="kw">pub fn</span> <span class="fn">meets_target</span>(hash: &amp;[u8; <span class="num">32</span>], target: &amp;[u8; <span class="num">32</span>]) -&gt; bool {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let mut</span> be = *hash; be.<span class="fn">reverse</span>(); <span class="cm">// Ordre Big-Endian</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;be &lt;= *target <span class="cm">// Comparaison directe sur 256 bits</span><br>
}<br>
<span class="kw">pub fn</span> <span class="fn">retarget_factor</span>(reel_secondes: f64) -&gt; f64 {<br>
&nbsp;&nbsp;&nbsp;&nbsp;(reel_secondes / (<span class="num">14.0</span> * <span class="num">24.0</span> * <span class="num">3600.0</span>)).<span class="fn">clamp</span>(<span class="num">0.25</span>, <span class="num">4.0</span>)<br>
}
          </div>
          <div class="glass glass-indigo" style="display:flex;flex-direction:column;justify-content:center;gap:.75em">
            <div class="h3" style="color:var(--lilac)">Logique mathématique</div>
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b><code class="mono">bits_to_target</code> :</b> place les 3 octets de la mantisse dans un tableau de 32 octets Big-Endian selon <code class="mono">exponent</code>.</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b><code class="mono">meets_target</code> :</b> inverse le hash (<code class="mono">be.reverse()</code>) et compare directement <code class="mono">be &lt;= *target</code> octet par octet.</div></div>
            <div class="step-row"><div class="step-num">3</div><div class="p-sm"><b><code class="mono">difficulty</code> :</b> convertit la cible en <code class="mono">f64</code> (base 256) et divise la cible max <code class="mono">0x1d00ffff</code> par la cible courante.</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">4</div><div class="p-sm"><b><code class="mono">retarget_factor</code> :</b> borne l'ajustement entre <code class="mono">×0.25</code> et <code class="mono">×4.0</code> comme le protocole Bitcoin.</div></div>
          </div>
        </div>
      </div>`
  },
  // 44
  {
    chap: '05 · PROJET RUST',
    title: 'Module Rust : src/header.rs',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 44 :</b> Structure Header fortement typée et sérialisation exacte sur 80 octets sans réallocation.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">05 · MODULE RUST : EN-TÊTE DE BLOC</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em"><code class="mono">src/header.rs</code> : Structure <code class="mono">Header</code> et sérialisation sur 80 octets</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.73em">
            <div class="code-head"><span>src/header.rs (27 lignes)</span><span>80 octets</span></div>
<span class="kw">use</span> crate::hash::sha256d;<br><br>
<span class="kw">pub struct</span> <span class="fn">Header</span> {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">pub</span> version: u32, <span class="cm">// 4 octets</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">pub</span> previous_block_hash: [u8; <span class="num">32</span>], <span class="cm">// 32 octets</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">pub</span> merkle_root_hash: [u8; <span class="num">32</span>], <span class="cm">// 32 octets</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">pub</span> time: u32, <span class="cm">// 4 octets</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">pub</span> bits: u32, <span class="cm">// 4 octets</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">pub</span> nonce: u32, <span class="cm">// 4 octets</span><br>
}<br>
<span class="kw">impl</span> Header {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">pub fn</span> <span class="fn">serialize</span>(&amp;<span class="kw">self</span>) -&gt; Vec&lt;u8&gt; {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let mut</span> v = Vec::<span class="fn">with_capacity</span>(<span class="num">80</span>); <span class="cm">// Capacité exacte</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v.<span class="fn">extend_from_slice</span>(&amp;<span class="kw">self</span>.version.<span class="fn">to_le_bytes</span>());<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v.<span class="fn">extend_from_slice</span>(&amp;<span class="kw">self</span>.previous_block_hash);<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v.<span class="fn">extend_from_slice</span>(&amp;<span class="kw">self</span>.merkle_root_hash);<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v.<span class="fn">extend_from_slice</span>(&amp;<span class="kw">self</span>.time.<span class="fn">to_le_bytes</span>());<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v.<span class="fn">extend_from_slice</span>(&amp;<span class="kw">self</span>.bits.<span class="fn">to_le_bytes</span>());<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v.<span class="fn">extend_from_slice</span>(&amp;<span class="kw">self</span>.nonce.<span class="fn">to_le_bytes</span>());<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v <span class="cm">// Retourne les 80 octets</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">pub fn</span> <span class="fn">hash</span>(&amp;<span class="kw">self</span>) -&gt; [u8; <span class="num">32</span>] { <span class="fn">sha256d</span>(&amp;<span class="kw">self</span>.<span class="fn">serialize</span>()) }<br>
}
          </div>
          <div class="glass glass-teal" style="display:flex;flex-direction:column;justify-content:center;gap:.8em">
            <div class="h3" style="color:var(--teal)">Logique binaire stricte</div>
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b>Typage fort :</b> impose la taille exacte de chaque champ à la compilation (<code class="mono">u32 = 4 o</code>, <code class="mono">[u8; 32] = 32 o</code>).</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b><code class="mono">Vec::with_capacity(80)</code> :</b> évite toute réallocation mémoire lors de l'assemblage des 6 champs.</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">3</div><div class="p-sm"><b>Méthode <code class="mono">.hash()</code> :</b> sérialise les 80 octets en Little-Endian puis applique <code class="mono">sha256d()</code> pour produire l'identifiant du bloc.</div></div>
          </div>
        </div>
      </div>`
  },
  // 45
  {
    chap: '05 · PROJET RUST',
    title: 'Module Rust : src/chain.rs',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 45 :</b> Les 3 verrous d\'intégrité de verify_chain() et gestion d\'erreur Result<(), String>.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">05 · MODULE RUST : CHAÎNE &amp; INTÉGRITÉ</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em"><code class="mono">src/chain.rs</code> : Minage, construction et vérification de la chaîne</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.72em">
            <div class="code-head"><span>src/chain.rs (48 lignes — extraits clés)</span><span>Result&lt;(), String&gt;</span></div>
<span class="kw">pub struct</span> <span class="fn">Block</span> { <span class="kw">pub</span> header: Header, <span class="kw">pub</span> data: String }<br><br>
<span class="kw">pub fn</span> <span class="fn">mine</span>(header: &amp;<span class="kw">mut</span> Header) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> target = <span class="fn">bits_to_target</span>(header.bits);<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">while</span> !<span class="fn">meets_target</span>(&amp;header.<span class="fn">hash</span>(), &amp;target) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;header.nonce = header.nonce.<span class="fn">wrapping_add</span>(<span class="num">1</span>);<br>
&nbsp;&nbsp;&nbsp;&nbsp;}<br>
}<br>
<span class="kw">pub fn</span> <span class="fn">verify_chain</span>(chain: &amp;[Block]) -&gt; Result&lt;(), String&gt; {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">for</span> (i, b) <span class="kw">in</span> chain.<span class="fn">iter</span>().<span class="fn">enumerate</span>() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">if</span> b.header.merkle_root_hash != <span class="fn">sha256d</span>(b.data.<span class="fn">as_bytes</span>()) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">return</span> Err(<span class="fn">format!</span>(<span class="str">"bloc {i} : contenu altéré..."</span>));<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">if</span> !<span class="fn">meets_target</span>(&amp;b.header.<span class="fn">hash</span>(), &amp;<span class="fn">bits_to_target</span>(b.header.bits)) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">return</span> Err(<span class="fn">format!</span>(<span class="str">"bloc {i} : la preuve-de-travail..."</span>));<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">if</span> i &gt; <span class="num">0</span> &amp;&amp; b.header.previous_block_hash != chain[i - <span class="num">1</span>].header.<span class="fn">hash</span>() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">return</span> Err(<span class="fn">format!</span>(<span class="str">"bloc {i} : l'empreinte du bloc précédent..."</span>));<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;&nbsp;&nbsp;Ok(()) <span class="cm">// Tous les blocs sont intègres</span><br>
}
          </div>
          <div class="glass glass-accent" style="display:flex;flex-direction:column;justify-content:center;gap:.75em">
            <div class="h3" style="color:var(--verm)">Les 3 verrous d'intégrité</div>
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b>Empreinte du contenu :</b> vérifie que <code class="mono">data</code> n'a pas été modifiée (<code class="mono">merkle_root_hash == sha256d(data)</code>).</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b>Preuve de travail :</b> vérifie que le hash respecte bien la cible <code class="mono">bits</code>.</div></div>
            <div class="step-row"><div class="step-num">3</div><div class="p-sm"><b>Chaînage :</b> vérifie que <code class="mono">previous_block_hash == hash du bloc i - 1</code>.</div></div>
            <div class="glass" style="margin-top:.2em;padding:.7em 1em">
              <p class="p-sm"><b><code class="mono">Result&lt;(), String&gt;</code> :</b> gestion d'erreur idiomatique Rust indiquant exactement quel bloc a cassé.</p>
            </div>
          </div>
        </div>
      </div>`
  },
  // 46
  {
    chap: '05 · PROJET RUST',
    title: 'Module Rust : src/main.rs',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 46 :</b> Les 6 démonstrations orchestrées par main.rs et le scénario complet de tentative de fraude.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">05 · MODULE RUST : ORCHESTRATEUR</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em"><code class="mono">src/main.rs</code> : Les 6 démonstrations et le scénario d'attaque</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.73em">
            <div class="code-head"><span>src/main.rs (142 lignes — structure)</span><span>6 démos</span></div>
<span class="kw">mod</span> chain; <span class="kw">mod</span> hash; <span class="kw">mod</span> header; <span class="kw">mod</span> pow; <span class="kw">mod</span> target;<br><br>
<span class="kw">fn</span> <span class="fn">demo_mini_blockchain</span>() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> bits = <span class="num">0x1f00ffff</span>; <span class="cm">// Difficulté adaptée au TP</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let mut</span> chain = <span class="fn">build_chain</span>(&amp;[<span class="str">"Alice -&gt; Bob : 10"</span>,<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="str">"Bob -&gt; Carole : 4"</span>, <span class="str">"Carole -&gt; Dave : 1"</span>], bits);<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="cm">// 1. Chaîne saine -&gt; Ok(())</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;chain[<span class="num">1</span>].data = <span class="str">"Bob -&gt; Eve : 400"</span>.<span class="fn">to_string</span>(); <span class="cm">// Fraude</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="cm">// 2. Contenu modifié -&gt; Err(contenu altéré)</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;chain[<span class="num">1</span>].header.merkle_root_hash = <span class="fn">sha256d</span>(chain[<span class="num">1</span>].data.<span class="fn">as_bytes</span>());<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="cm">// 3. Empreinte MAJ -&gt; Err(PoW non satisfaite)</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">mine</span>(&amp;<span class="kw">mut</span> chain[<span class="num">1</span>].header); <span class="cm">// Pirate re-mine le bloc 1</span><br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="cm">// 4. Bloc 1 re-miné -&gt; Err(bloc 2 cassé !)</span><br>
}<br>
<span class="kw">fn</span> <span class="fn">main</span>() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="kw">let</span> message = <span class="str">b"hello world"</span>;<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">demo_sha256</span>(message); <span class="fn">demo_nonce</span>(message);<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">demo_preuve_de_travail</span>(message); <span class="fn">demo_cible_difficulte</span>();<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">demo_blocs_reels</span>(); <span class="fn">demo_mini_blockchain</span>();<br>
}
          </div>
          <div class="glass glass-must" style="display:flex;flex-direction:column;justify-content:center;gap:.8em">
            <div class="h3" style="color:var(--must)">Progression pédagogique</div>
            <div class="step-row"><div class="step-num">1</div><div class="p-sm"><b>3.4 à 3.9 :</b> reproduit et valide chaque valeur mathématique du support <i>« blockchain discovery »</i> (SHA-256, Little-Endian, PoW, cible, difficulté).</div></div>
            <div class="step-row"><div class="step-num">2</div><div class="p-sm"><b>Blocs réels :</b> vérifie les empreintes exactes du Bloc 125 552 et du Bloc Genesis (Bloc 0).</div></div>
            <div class="step-row" style="margin-bottom:0"><div class="step-num">3</div><div class="p-sm"><b>Scénario d'attaque :</b> démontre étape par étape pourquoi même en re-minant le bloc 1 falsifié, le bloc 2 rejette la fraude.</div></div>
          </div>
        </div>
      </div>`
  },
  // 47
  {
    chap: '05 · EXÉCUTION RUST',
    title: 'Sortie console : cargo run --release (SHA-256, PoW, Cible)',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 47 :</b> Sortie réelle de cargo run --release : Rust trouve le nonce à 5 zéros en 1 899 ms contre 12 241 ms en JavaScript.',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">05 · EXÉCUTION DU CODE RUST (1/2)</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Sortie console : <code class="mono">cargo run --release</code> (SHA-256, PoW, Cible)</h2>
        <div class="code-box rv d2" style="font-size:.73em;line-height:1.5">
          <div class="code-head"><span>PS C:\\3 eme BI\\Cybersecurity\\DS2\\Rust blockchain\\blockchain_tp&gt; cargo run --release</span><span>Finished in 0.06s</span></div>
Running <span class="str">\`target\\release\\blockchain_tp.exe\`</span><br>
==================== 3.4 SHA-256 ====================<br>
sha256 : <span class="fn">b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9</span>  (== attendu)<br>
==================== 3.5 Nonce et Little-Endian ====================<br>
1 en Big-Endian : <span class="num">00000001</span>  |  1 en Little-Endian : <span class="num">01000000</span>  |  nonce 1000 (LE) : <span class="str">e8030000</span><br>
sha256(msg+nonce) : <span class="fn">51b2583117a8e0c8551883127bba6bdc3fe6603ac58ce4ad5c1c2a6def9be485</span>  (== attendu)<br>
==================== 3.6 Preuve-de-travail ====================<br>
nonce pour '00' : <span class="str">0e000000</span>  |  hash : <span class="fn">003a669f5c15dd75046bae1661f6a7326bbb80ec217080bff5c97286dc03d7c6</span><br>
hash: <span class="fn">003a66...</span> nonce: <span class="num">0000000e</span> elapsedTime: <span class="fn">0 ms</span>   |   hash: <span class="fn">0001c1...</span> nonce: <span class="num">00001f0a</span> elapsedTime: <span class="fn">32 ms</span><br>
hash: <span class="fn">00008e...</span> nonce: <span class="num">0000fca8</span> elapsedTime: <span class="fn">162 ms</span> |   hash: <span class="fn">000003...</span> nonce: <span class="num">0008e973</span> elapsedTime: <span class="num">1899 ms</span><br>
==================== 3.7 - 3.9 Cible, difficulté, ajustement ====================<br>
difficulté pour bits <span class="num">0x1b0404cb</span> : <span class="fn">16307.420939</span>  |  2016 blocs en 12j -&gt; cible × 0.8571 -&gt; diff × 1.1667
        </div>
        <div class="glass glass-teal rv d3" style="margin-top:.85em">
          <p class="p-sm"><b>Performance mesurée :</b> en mode <code class="mono">--release</code>, Rust trouve le nonce à 5 zéros (<code class="mono">0x0008e973</code>) en <b>1 899 ms</b> contre <b>12 241 ms</b> en JavaScript, avec <b>100 % d'exactitude</b> sur les empreintes.</p>
        </div>
      </div>`
  },
  // 48
  {
    chap: '05 · EXÉCUTION RUST',
    title: 'Sortie console : Blocs réels & Détection de fraude',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 48 :</b> Vérification des blocs 125 552 et Genesis + simulateur interactif des 4 étapes de verify_chain().',
    html: `
      <div class="pad pad-top">
        <div class="kick rv">05 · EXÉCUTION DU CODE RUST (2/2)</div>
        <h2 class="h2 rv d1" style="margin-bottom:.7em">Sortie console : Blocs réels et détection de fraude en cascade</h2>
        <div class="grid-2 rv d2">
          <div class="code-box" style="font-size:.7em;line-height:1.45">
            <div class="code-head"><span>Sortie cargo run --release</span><span>Blocs &amp; Fraude</span></div>
==================== 3.10 Bloc 125552 ====================<br>
empreinte : <span class="fn">00000000000000001e8d6829a8a21adc5d38d0a473b144b6765798e61f98bd1d</span> | valide ? <span class="str">true</span><br>
==================== Bloc genesis (bloc 0) ================<br>
empreinte : <span class="fn">000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f</span> | valide ? <span class="str">true</span><br>
==================== Mini-blockchain ======================<br>
bloc 0 : hash <span class="num">0000e52b41824054...</span> nonce <span class="num">32844</span><br>
bloc 1 : hash <span class="num">00004c35d82ea9b1...</span> nonce <span class="num">30651</span><br>
bloc 2 : hash <span class="num">0000102a97e30b2b...</span> nonce <span class="num">47965</span><br>
chaîne intacte        -&gt; <span class="str">Ok(())</span><br>
contenu modifié       -&gt; <span class="kw">Err</span>(<span class="str">"bloc 1 : contenu altéré..."</span>)<br>
empreinte contenu MAJ -&gt; <span class="kw">Err</span>(<span class="str">"bloc 1 : preuve-de-travail..."</span>)<br>
bloc 1 re-miné        -&gt; <span class="kw">Err</span>(<span class="str">"bloc 2 : bloc précédent..."</span>)
          </div>
          <div style="display:flex;flex-direction:column;gap:.8em;justify-content:center">
            <div class="glass glass-accent">
              <div class="h3" style="color:var(--verm)">Simulateur interactif <code class="mono">verify_chain()</code></div>
              <p class="p-sm" style="margin:.3em 0 .6em">Cliquez sur chaque étape de la tentative de fraude :</p>
              <div style="display:flex;flex-wrap:wrap;gap:.45em">
                <button class="btn-action teal" style="font-size:.78em" onclick="App.stepRustAttack(1)">1. Chaîne saine</button>
                <button class="btn-action" style="font-size:.78em" onclick="App.stepRustAttack(2)">2. Contenu modifié</button>
                <button class="btn-action indigo" style="font-size:.78em" onclick="App.stepRustAttack(3)">3. Hash MAJ</button>
                <button class="btn-action" style="font-size:.78em" onclick="App.stepRustAttack(4)">4. Bloc 1 re-miné</button>
              </div>
              <div class="live-out" id="rust-attack-out">Cliquez sur une étape pour voir le verdict de verify_chain()…</div>
            </div>
            <div class="glass">
              <p class="p-sm"><b>Démonstration complète :</b> les 3 étapes de falsification échouent successivement face à <code class="mono">verify_chain()</code>. L'immutabilité repose sur le coût de re-minage de toute la suite.</p>
            </div>
          </div>
        </div>
      </div>`
  },
  // 49
  {
    chap: 'CONCLUSION',
    title: 'Conclusion : Confiance mathématique',
    scene: 'ambient_cyber',
    light: false,
    note: '<b>Planche 49 :</b> Les 3 piliers à retenir. "Don\'t trust, verify."',
    html: `
      <div class="pad">
        <div class="kick rv">PLANCHE XLIX · CONCLUSION</div>
        <h2 class="h1 rv d1" style="margin-bottom:.7em">La blockchain ne supprime pas la confiance.<br><span class="ser" style="color:var(--must)">Elle la déplace vers le code et les maths.</span></h2>
        <div class="grid-3 rv d2">
          <div class="glass glass-teal">
            <div class="big" style="font-size:clamp(28px,2.6vw,48px);color:var(--teal)">01</div>
            <div class="h3" style="margin:.3em 0">Confiance mathématique</div>
            <p class="p-sm">SHA-256, signatures asymétriques et consensus remplacent l'autorité centrale.</p>
          </div>
          <div class="glass glass-must">
            <div class="big" style="font-size:clamp(28px,2.6vw,48px);color:var(--must)">02</div>
            <div class="h3" style="margin:.3em 0">Immutabilité coûteuse</div>
            <p class="p-sm">Vérifier prend 1 milliseconde ; réécrire l'historique exige &gt; 51 % du réseau.</p>
          </div>
          <div class="glass glass-accent">
            <div class="big" style="font-size:clamp(28px,2.6vw,48px);color:var(--verm)">03</div>
            <div class="h3" style="margin:.3em 0">Responsabilité humaine</div>
            <p class="p-sm">Le protocole est robuste, mais le maillon faible reste la protection de vos clés.</p>
          </div>
        </div>
        <div class="glass rv d3" style="margin-top:1.1em;text-align:center">
          <p class="p"><i>« Don't trust, verify. »</i> — Le code exécuté prouve la règle.</p>
        </div>
      </div>`
  },
  // 50
  {
    chap: 'FIN',
    title: 'Merci ! Place à vos questions',
    scene: 'blockchain_finale',
    light: false,
    note: '<b>Planche 50 :</b> Fin de la présentation. Ouvrir la discussion avec le jury et les étudiants.',
    html: `
      <div class="pad" style="align-items:center;text-align:center">
        <div class="glass rv" style="max-width:680px;padding:2.5vw 3.5vw">
          <div class="kick">FIN DE LA PRÉSENTATION</div>
          <h1 class="h1" style="margin-top:.2em">Merci ! <br><span class="ser" style="color:var(--must)">Place à vos questions.</span></h1>
          <div style="margin-top:1.4em">
            <span class="chip verm">Hassen Achour</span>
            <span class="chip teal">3e année BI · Groupe 2</span>
            <span class="chip must">IHEC Carthage · 2026–2027</span>
          </div>
          <div class="glass" style="margin-top:1.3em;text-align:left;padding:.85em 1.1em;font-size:.78em;border-color:rgba(242,193,78,.28)">
            <b style="color:var(--must)">Note de transparence :</b> Cette présentation a été conçue avec l’assistance de l’IA et personnalisée par mes soins. En revanche, l’ensemble de l’analyse, de l’explication du code et de l’implémentation en langage Rust (<code class="mono">blockchain_tp</code>) constitue mon travail personnel ; l’IA n’y a été utilisée que de manière ponctuelle pour découvrir la syntaxe de Rust, un langage nouveau pour moi.
          </div>
        </div>
      </div>`
  }
];
