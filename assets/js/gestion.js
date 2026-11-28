/* RICCI, espace Gestion : vues et interactions de la maquette. Données fictives. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const vue = $('#vue');
  const FRAIS = { retrait: 0, locale: 6, expedition: 12 };
  const RECEP = { retrait: 'Ramassage local', locale: 'Livraison locale', expedition: 'Expédition' };
  const PAIE = { carte: 'Carte', interac: 'Virement Interac' };
  const STATUTS = {
    attente: ['En attente de paiement', 'warning'], preparation: ['En préparation', 'info'], prete: ['Prête au retrait', 'gold'],
    expediee: ['Expédiée', 'info'], terminee: ['Terminée', 'success'], annulee: ['Annulée', ''],
  };
  const badge = (s) => `<span class="badge ${STATUTS[s][1] ? 'badge--' + STATUTS[s][1] : ''}">${STATUTS[s][0]}</span>`;

  const COMMANDES = [
    { no: 1052, date: "Aujourd'hui, 9 h 42", client: 'Aïcha Bamba', mail: 'aicha.b@exemple.ca', tel: '581 555-0142', art: [['kit', 1]], rec: 'retrait', paie: 'interac', st: 'attente', nouv: true },
    { no: 1051, date: "Aujourd'hui, 8 h 15", client: 'Marc-André Tremblay', mail: 'ma.tremblay@exemple.ca', tel: '418 555-0187', art: [['creme', 2]], rec: 'locale', paie: 'carte', st: 'preparation', nouv: true },
    { no: 1050, date: 'Hier, 19 h 03', client: 'Fatou Diallo', mail: 'fatou.diallo@exemple.ca', tel: '581 555-0133', art: [['kit', 1], ['huile', 1]], rec: 'expedition', paie: 'carte', st: 'preparation' },
    { no: 1049, date: 'Hier, 14 h 27', client: 'Sophie Gagnon', mail: 'sophie.g@exemple.ca', tel: '418 555-0161', art: [['huile', 1]], rec: 'retrait', paie: 'carte', st: 'prete' },
    { no: 1048, date: '26 nov., 17 h 50', client: 'Nadia Joseph', mail: 'nadia.joseph@exemple.ca', tel: '581 555-0119', art: [['kit', 2]], rec: 'retrait', paie: 'interac', st: 'attente' },
    { no: 1047, date: '26 nov., 11 h 12', client: 'Kevin Mbala', mail: 'k.mbala@exemple.ca', tel: '418 555-0174', art: [['creme', 1]], rec: 'locale', paie: 'carte', st: 'terminee' },
    { no: 1046, date: '25 nov., 16 h 31', client: 'Émilie Côté', mail: 'emilie.cote@exemple.ca', tel: '514 555-0128', art: [['kit', 1]], rec: 'expedition', paie: 'carte', st: 'expediee' },
    { no: 1045, date: '24 nov., 10 h 05', client: 'Grace Ndiaye', mail: 'grace.ndiaye@exemple.ca', tel: '581 555-0156', art: [['creme', 1], ['huile', 1]], rec: 'retrait', paie: 'interac', st: 'terminee' },
    { no: 1044, date: '23 nov., 13 h 48', client: 'Julie Bouchard', mail: 'julie.b@exemple.ca', tel: '418 555-0193', art: [['kit', 1]], rec: 'retrait', paie: 'carte', st: 'annulee' },
    { no: 1043, date: '22 nov., 20 h 16', client: 'Mariam Touré', mail: 'mariam.toure@exemple.ca', tel: '438 555-0107', art: [['huile', 2]], rec: 'expedition', paie: 'carte', st: 'terminee' },
  ];
  COMMANDES.forEach((c) => {
    c.st0 = c.st;
    c.sous = c.art.reduce((a, [id, q]) => a + PRODUITS[id].prix * q, 0);
    c.frais = FRAIS[c.rec];
    c.tps = (c.sous + c.frais) * TAXES.tps; c.tvq = (c.sous + c.frais) * TAXES.tvq;
    c.total = c.sous + c.frais + c.tps + c.tvq;
  });
  const STOCK = { creme: 18, huile: 4 };
  const stockKit = () => Math.min(STOCK.creme, STOCK.huile);
  const articlesTxt = (c) => c.art.map(([id, q]) => `${q} x ${PRODUITS[id].court.replace(/^(La |Le |L')/, '')}`).join(', ');

  let toastT;
  function toast(msg) {
    const t = $('[data-adm-toast]'); t.innerHTML = ic('coche') + msg; t.classList.add('is-visible');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-visible'), 3200);
  }
  const head = (sur, titre, sous, actions = '') => `<div class="adm-head"><div><p class="eyebrow">${sur}</p><h1>${titre}</h1>${sous ? `<p>${sous}</p>` : ''}</div><div class="row">${actions}</div></div>`;
  const majCompteur = () => { $('[data-a-traiter]').textContent = COMMANDES.filter((c) => ['attente', 'preparation'].includes(c.st)).length; };

  /* ---------------- Vues ---------------- */
  const V = {};

  V.tableau = () => {
    const ventes = [22, 46, 0, 40, 68, 24, 46, 92, 0, 40, 45.99, 66, 0, 24, 86, 40, 52, 46, 0, 88, 40, 92, 24, 46, 66, 0, 45.99, 92, 85.99, 45.99];
    const max = 100;
    const jours = ventes.map((v, i) => { const d = new Date(2026, 9, 30 + i); return { v, l: d.toLocaleDateString('fr-CA', { day: 'numeric', month: 'short' }) }; });
    const total = ventes.reduce((a, b) => a + b, 0);
    const recentes = COMMANDES.slice(0, 5);
    return head('Vendredi 28 novembre 2026', 'Bonjour, bonne journée.', 'Voici ce qui demande votre attention aujourd\'hui.',
      `<a class="btn btn--secondary btn--m" href="#article">${ic('crayon')} Écrire un article</a><a class="btn btn--primary btn--m" href="#produit/nouveau">${ic('plus')} Ajouter un produit</a>`) +
    `<div class="grid-4">
      <div class="card kpi"><div class="kpi__top">Ventes de novembre <span class="kpi__ico">${ic('tendance')}</span></div><div class="kpi__val">${argent(total)}</div><div class="kpi__delta"><b>+18 %</b> par rapport à octobre</div></div>
      <a class="card kpi" href="#commandes/preparation"><div class="kpi__top">Commandes à préparer <span class="kpi__ico">${ic('colis')}</span></div><div class="kpi__val">${COMMANDES.filter((c) => c.st === 'preparation').length}</div><div class="kpi__delta">dont 1 en livraison locale</div></a>
      <a class="card kpi" href="#commandes/attente"><div class="kpi__top">En attente de paiement <span class="kpi__ico">${ic('courriel')}</span></div><div class="kpi__val">${COMMANDES.filter((c) => c.st === 'attente').length}</div><div class="kpi__delta">Virements Interac à vérifier</div></a>
      <a class="card kpi" href="#produits"><div class="kpi__top">Stock faible <span class="kpi__ico" style="background:var(--warning-bg);color:var(--warning)">${ic('alerte')}</span></div><div class="kpi__val">1</div><div class="kpi__delta">Huile : ${STOCK.huile} restantes, le kit en dépend</div></a>
    </div>
    <div class="grid-3-1">
      <div class="card"><div class="card__head"><h2>Ventes des 30 derniers jours</h2><span class="small muted">Total : <b style="color:var(--ink)">${argent(total)}</b></span></div>
        <div class="chart" role="img" aria-label="Ventes quotidiennes du 30 octobre au 28 novembre 2026, total ${argent(total)}">
          <div class="chart__grid" aria-hidden="true"><span data-v="100 $"></span><span data-v="50 $"></span><span data-v=""></span></div>
          ${jours.map((j, i) => `<div class="bar${i === jours.length - 1 ? ' is-today' : ''}" style="height:${Math.max(1.5, (j.v / max) * 100)}%" data-tip="${j.l} : ${argent(j.v)}"></div>`).join('')}
        </div>
        <div class="chart-x"><span>30 oct.</span><span>7 nov.</span><span>15 nov.</span><span>22 nov.</span><span>Aujourd'hui</span></div>
        <table class="sr-only"><caption>Ventes par jour</caption>${jours.map((j) => `<tr><th>${j.l}</th><td>${argent(j.v)}</td></tr>`).join('')}</table>
      </div>
      <div class="card"><div class="card__head"><h2>À faire aujourd'hui</h2><span class="small muted">4 tâches</span></div>
        <ul class="tasks">
          <li><label class="task"><input type="checkbox"><div><b>Vérifier le virement Interac de la commande 1052</b><span>Aïcha Bamba, ${argent(COMMANDES[0].total)}</span></div></label></li>
          <li><label class="task"><input type="checkbox"><div><b>Préparer la commande 1051</b><span>Livraison locale à Jonquière, 2 crèmes</span></div></label></li>
          <li><label class="task"><input type="checkbox" checked><div><b>Prévenir Sophie Gagnon : commande 1049 prête</b><span>Message WhatsApp envoyé à 9 h 10</span></div></label></li>
          <li><label class="task"><input type="checkbox"><div><b>Réapprovisionner l'huile capillaire</b><span>${STOCK.huile} en stock, kits disponibles limités à ${stockKit()}</span></div></label></li>
        </ul>
      </div>
    </div>
    <div class="grid-3-1">
      <div class="card"><div class="card__head"><h2>Commandes récentes</h2><a href="#commandes">Tout voir</a></div>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Commande</th><th>Client</th><th>Réception</th><th>Statut</th><th class="num">Total</th></tr></thead><tbody>
        ${recentes.map((c) => `<tr data-href="#commande/${c.no}"><td><b>${c.no}</b><br><small class="muted">${c.date}</small></td><td>${c.client}</td><td>${RECEP[c.rec]}</td><td>${badge(c.st)}</td><td class="num">${argent(c.total)}</td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="card"><div class="card__head"><h2>Stock</h2><a href="#produits">Gérer</a></div>
        ${[['creme', STOCK.creme, 30], ['huile', STOCK.huile, 30], ['kit', stockKit(), 30]].map(([id, q, cap]) => `<div class="stock-row"><img class="thumb" src="${img(PRODUITS[id].img)}" alt=""><div><b style="font-size:13px;font-weight:500">${PRODUITS[id].nom}</b><div class="meter"><i class="${q <= 5 ? 'is-low' : ''}" style="width:${(q / cap) * 100}%"></i></div></div><span class="small" style="color:${q <= 5 ? 'var(--warning)' : 'var(--ink)'}">${q <= 5 ? ic('alerte', 'i--s') : ''} ${q}</span></div>`).join('')}
      </div>
    </div>
    <div class="grid-2">
      <div class="card"><div class="card__head"><h2>Texture News</h2><a href="#journal">Tous les articles</a></div>
        <div class="stock-row" style="grid-template-columns:72px 1fr auto"><img class="thumb" style="width:72px;height:56px" src="${img('profil')}" alt=""><div><b style="font:400 18px/1.2 var(--serif)">Aux racines de la couronne</b><small class="muted" style="display:block">Publié le 12 nov. · 412 lectures</small></div><span class="badge badge--success">Publié</span></div>
        <div class="stock-row" style="grid-template-columns:72px 1fr auto"><img class="thumb" style="width:72px;height:56px" src="${img('famille')}" alt=""><div><b style="font:400 18px/1.2 var(--serif)">Un soin en famille</b><small class="muted" style="display:block">Brouillon modifié hier</small></div><a class="btn btn--secondary btn--m" href="#article">Continuer</a></div>
      </div>
      <div class="card"><div class="card__head"><h2>Avant la mise en ligne</h2><span class="small muted">9 sur 12 validés</span></div>
        <div class="progress-ring" style="margin-bottom:16px"><div class="meter"><i style="width:75%"></i></div><b>75 %</b></div>
        <ul class="check-list">
          <li class="ok">${ic('coche')} Prix, stocks et fiches des trois produits</li>
          <li class="ok">${ic('coche')} Commande test en paiement par carte (mode test)</li>
          <li class="ok">${ic('coche')} Commande test en virement Interac</li>
          <li class="todo">${ic('alerte')} Listes INCI et étiquetage final à valider</li>
          <li class="todo">${ic('alerte')} Adresse et horaires du point de retrait à confirmer</li>
          <li class="todo">${ic('alerte')} Autorisation écrite pour activer les paiements réels</li>
        </ul>
      </div>
    </div>`;
  };

  V.commandes = (filtre = 'toutes') => {
    const cnt = (s) => COMMANDES.filter((c) => c.st === s).length;
    const tabs = [['toutes', 'Toutes', COMMANDES.length], ['attente', 'En attente de paiement', cnt('attente')], ['preparation', 'En préparation', cnt('preparation')], ['prete', 'Prêtes au retrait', cnt('prete')], ['expediee', 'Expédiées', cnt('expediee')], ['terminee', 'Terminées', cnt('terminee')], ['annulee', 'Annulées', cnt('annulee')]];
    const liste = filtre === 'toutes' ? COMMANDES : COMMANDES.filter((c) => c.st === filtre);
    return head('Boutique', 'Commandes', `${COMMANDES.length} commandes ce mois-ci`, `<button class="btn btn--secondary btn--m" type="button" data-toast-msg="Export CSV prêt au téléchargement">${ic('telecharger')} Exporter</button>`) +
    `<div class="card" style="padding-bottom:0">
      <div class="tabs" role="tablist" style="margin:-8px -24px 18px;padding:0 16px">${tabs.map(([k, l, n]) => `<a class="tab" role="tab" href="#commandes/${k}" aria-selected="${k === filtre}">${l} <span>${n}</span></a>`).join('')}</div>
      <div class="toolbar" style="margin-bottom:18px"><label class="adm-search"><svg class="i i--s"><use href="#i-recherche"/></svg><input placeholder="N° de commande ou nom du client" data-filtre-cmd></label><span class="select-pill">${ic('filtre', 'i--s')} Réception : toutes</span><span class="select-pill">${ic('calendrier', 'i--s')} Novembre 2026</span></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Commande</th><th>Date</th><th>Client</th><th>Articles</th><th>Réception</th><th>Paiement</th><th>Statut</th><th class="num">Total</th></tr></thead><tbody data-lignes-cmd>
      ${liste.map((c) => `<tr data-href="#commande/${c.no}" data-txt="${(c.no + ' ' + c.client).toLowerCase()}"><td><b>${c.no}</b>${c.nouv ? ' <span class="badge badge--gold" style="font-size:10px;padding:2px 7px">Nouvelle</span>' : ''}</td><td>${c.date}</td><td class="who">${c.client}<small>${c.mail}</small></td><td>${articlesTxt(c)}</td><td>${RECEP[c.rec]}</td><td>${PAIE[c.paie]}</td><td>${badge(c.st)}</td><td class="num"><b>${argent(c.total)}</b></td></tr>`).join('') || '<tr><td colspan="8" class="muted">Aucune commande dans cette catégorie.</td></tr>'}
      </tbody></table></div>
    </div>`;
  };

  V.commande = (no) => {
    const c = COMMANDES.find((x) => String(x.no) === String(no)) || COMMANDES[0];
    const actions = c.st === 'attente'
      ? `<button class="btn btn--primary btn--m" type="button" data-payer="${c.no}">${ic('coche')} Confirmer la réception du paiement</button>`
      : c.st === 'preparation'
        ? `<button class="btn btn--primary btn--m" type="button" data-prete="${c.no}">${ic('colis')} ${c.rec === 'retrait' ? 'Marquer prête au retrait' : 'Marquer expédiée'}</button>`
        : c.st === 'prete' ? `<button class="btn btn--primary btn--m" type="button" data-terminer="${c.no}">${ic('coche')} Marquer retirée</button>` : '';
    const histo = [
      [ic('recu'), 'Commande créée', c.date],
      [ic('courriel'), 'Courriel de confirmation envoyé à ' + c.mail, c.date],
      ...(c.paie === 'interac' ? [[ic('courriel'), 'Instructions de virement Interac envoyées', c.date]] : [[ic('carte'), 'Paiement par carte accepté', c.date]]),
      ...(c.hist || []),
    ];
    return `<a class="back" href="#commandes">${ic('fleche-gauche', 'i--s')} Toutes les commandes</a>` +
      head(c.date, `Commande ${c.no} ${badge(c.st)}`, '', `<button class="btn btn--secondary btn--m" type="button" data-toast-msg="Bon de préparation envoyé à l'imprimante">${ic('imprimer')} Imprimer le bon</button><a class="btn btn--secondary btn--m" href="https://wa.me/15814470450">${ic('whatsapp')} Écrire au client</a>${actions}`) +
    `<div class="grid-3-1">
      <div style="display:grid;gap:16px">
        <div class="card"><div class="card__head"><h2>Articles</h2><span class="small muted">${c.art.reduce((a, x) => a + x[1], 0)} article(s)</span></div>
          ${c.art.map(([id, q]) => { const p = PRODUITS[id]; return `<div class="stock-row" style="grid-template-columns:56px 1fr auto"><img class="thumb" style="width:56px;height:56px" src="${img(p.img)}" alt=""><div><b style="font:400 19px/1.2 var(--serif)">${p.nom}</b><small class="muted" style="display:block">${p.format} · ${argent(p.prix)} x ${q}</small>${id === 'kit' ? `<small style="color:var(--warning);display:block;margin-top:4px">Pensez à retirer 1 crème et 1 huile du stock</small>` : ''}</div><b>${argent(p.prix * q)}</b></div>`; }).join('')}
          <div class="kv" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--line)"><div><span>Sous-total</span><b>${argent(c.sous)}</b></div><div><span>${RECEP[c.rec]}</span><b>${c.frais ? argent(c.frais) : 'Gratuit'}</b></div><div><span>TPS (5 %)</span><b>${argent(c.tps)}</b></div><div><span>TVQ (9,975 %)</span><b>${argent(c.tvq)}</b></div><div style="font-size:16px"><span style="color:var(--ink)">Total</span><b>${argent(c.total)}</b></div></div>
        </div>
        <div class="card"><div class="card__head"><h2>Historique</h2></div><ol class="timeline-adm">${histo.map(([i, t, d]) => `<li><b>${i}</b><div>${t}<small>${d}</small></div></li>`).join('')}</ol></div>
        <div class="card"><div class="card__head"><h2>Note interne</h2><span class="small muted">Visible seulement dans la Gestion</span></div><div class="field"><textarea aria-label="Note interne" placeholder="Ex. : la cliente passe samedi vers 14 h."></textarea></div></div>
      </div>
      <div style="display:grid;gap:16px">
        <div class="card"><div class="card__head"><h2>Client</h2><span class="badge">1re commande</span></div><div class="kv"><div><span>Nom</span><b>${c.client}</b></div><div><span>Courriel</span><a href="mailto:${c.mail}" style="text-decoration:underline">${c.mail}</a></div><div><span>Téléphone</span><b>${c.tel}</b></div><div><span>Infolettre</span><b>Inscrite</b></div></div></div>
        <div class="card"><div class="card__head"><h2>Réception</h2>${c.rec === 'retrait' ? '<span class="badge badge--success">Gratuit</span>' : `<span class="badge badge--gold">${argent(c.frais)}</span>`}</div><div class="kv"><div><span>Mode</span><b>${RECEP[c.rec]}</b></div>${c.rec === 'retrait' ? '<div><span>Lieu</span><b>Point de retrait, Chicoutimi</b></div><div><span>Horaires</span><b>Mar. au sam., 10 h à 18 h</b></div>' : `<div><span>Adresse</span><b>${c.rec === 'locale' ? '2215, rue Saint-Hubert, Jonquière' : '480, avenue Laurier, Montréal'}</b></div>`}</div>
          <label class="setting" style="grid-template-columns:1fr auto;padding-top:16px;margin-top:16px;border-top:1px solid var(--line)"><div><b>Prévenir le client automatiquement</b><p>Courriel et WhatsApp quand la commande est prête</p></div><button class="switch" type="button" role="switch" aria-checked="true" data-switch></button></label></div>
        <div class="card"><div class="card__head"><h2>Paiement</h2>${c.st === 'attente' ? '<span class="badge badge--warning">En attente</span>' : '<span class="badge badge--success">Reçu</span>'}</div><div class="kv"><div><span>Moyen</span><b>${PAIE[c.paie]}</b></div><div><span>Montant</span><b>${argent(c.total)}</b></div>${c.paie === 'interac' ? `<div><span>Référence attendue</span><b>${c.no}</b></div><div><span>À envoyer à</span><b>contact@riccicosmetics.ca</b></div>` : '<div><span>Prestataire</span><b>WooPayments</b></div><div><span>Carte</span><b>Visa se terminant par 4242</b></div>'}</div>
          ${c.st === 'attente' ? '<p class="note" style="margin-top:16px">' + ic('alerte') + '<span>Vérifiez la réception du virement dans votre compte bancaire avant de confirmer le paiement.</span></p>' : ''}</div>
      </div>
    </div>`;
  };

  V.produits = () => head('Boutique', 'Produits et stock', '3 produits publiés', `<a class="btn btn--primary btn--m" href="#produit/nouveau">${ic('plus')} Ajouter un produit</a>`) +
    `<p class="note note--warn">${ic('alerte')}<span><b>Stock du kit :</b> le kit contient une crème et une huile. Quand vous vendez un kit, retirez aussi 1 crème et 1 huile ci-dessous. Le nombre de kits disponibles se calcule automatiquement à partir des deux soins.</span></p>
    <div class="card" style="padding-bottom:0"><div class="tbl-wrap" style="margin-top:-24px"><table class="tbl"><thead><tr><th>Produit</th><th>Référence</th><th class="num">Prix</th><th>Stock</th><th>Statut</th><th class="num">Ventes 30 j</th><th></th></tr></thead><tbody>
    ${[['creme', 'RIC-CR-200', 14], ['huile', 'RIC-HU-100', 11], ['kit', 'RIC-KIT-01', 19]].map(([id, ref, v]) => { const p = PRODUITS[id]; const stock = id === 'kit'
      ? `<span class="small" data-stock-kit><b>${stockKit()}</b> disponibles <small class="muted" style="display:block">limité par l'huile</small></span>`
      : `<span class="stepper"><button type="button" data-stock="${id}" data-d="-1" aria-label="Retirer une unité">${ic('moins', 'i--s')}</button><output data-stock-val="${id}">${STOCK[id]}</output><button type="button" data-stock="${id}" data-d="1" aria-label="Ajouter une unité">${ic('plus', 'i--s')}</button></span>${STOCK[id] <= 5 ? ` <span class="badge badge--warning" data-low="${id}">Stock faible</span>` : ''}`;
      return `<tr><td><a class="prod-cell" href="#produit/${id}"><img class="thumb" src="${img(p.img)}" alt=""><span><b>${p.nom}</b><small class="muted">${p.format}</small></span></a></td><td><code style="font-size:12px">${ref}</code></td><td class="num">${argent(p.prix)}${p.avant ? `<br><s class="xs muted">${argent(p.avant)}</s>` : ''}</td><td>${stock}</td><td><span class="badge badge--success">Publié</span></td><td class="num">${v}</td><td><a class="icon-btn" href="#produit/${id}" aria-label="Modifier ${p.nom}">${ic('crayon', 'i--s')}</a></td></tr>`; }).join('')}
    </tbody></table></div></div>`;

  V.produit = (id) => {
    const nouveau = id === 'nouveau'; const p = PRODUITS[id] || PRODUITS.creme;
    const val = (v) => nouveau ? '' : v;
    const gal = nouveau ? [] : p.galerie;
    return `<a class="back" href="#produits">${ic('fleche-gauche', 'i--s')} Produits et stock</a>` +
      head(nouveau ? 'Nouveau produit' : 'Modifier le produit', nouveau ? 'Ajouter un produit' : p.nom, nouveau ? 'Remplissez la fiche : chaque champ apparaît sur la page produit.' : 'Dernière modification : hier à 16 h 20', `${nouveau ? '' : `<a class="btn btn--secondary btn--m" href="../produit.html?p=${p.id}" target="_blank" rel="noopener">${ic('oeil')} Voir la fiche</a>`}<button class="btn btn--primary btn--m" type="button" data-toast-msg="Modifications enregistrées et publiées">${ic('coche')} Enregistrer</button>`) +
    `<div class="grid-3-1">
      <div style="display:grid;gap:16px">
        <div class="card"><div class="card__head"><h2>Informations générales</h2></div><div class="form-grid">
          <div class="field full"><label>Nom du produit</label><input value="${val(p.nom)}" placeholder="Ex. : Crème hydratante & nourrissante"></div>
          <div class="field"><label>Type</label><select><option>${nouveau ? 'Choisir' : p.type}</option><option>Crème</option><option>Huile</option><option>Kit</option></select></div>
          <div class="field"><label>Contenance</label><input value="${val(p.format)}" placeholder="Ex. : 200 mL"></div>
          <div class="field full"><label>Description et bienfaits</label><textarea style="height:120px">${val(p.accroche)}</textarea><span class="hint"><span>Texte affiché en haut de la fiche</span><span>${nouveau ? 0 : p.accroche.length} caractères</span></span></div>
        </div></div>
        <div class="card"><div class="card__head"><h2>Photos et vidéo</h2><span class="small muted">Glissez pour changer l'ordre</span></div><div class="photos">
          ${gal.map(([k], i) => `<div class="ph"><img src="${img(k)}" alt="">${i === 0 ? '<span class="badge badge--gold">Principale</span>' : ''}</div>`).join('')}
          <div class="dropzone">${ic('televerser')}<span>Ajouter une photo<br>ou une vidéo</span></div>
        </div><p class="xs muted" style="margin-top:12px">Format conseillé : carré, 1 600 px minimum. Les images sont converties en WebP automatiquement pour un site rapide.</p></div>
        <div class="card"><div class="card__head"><h2>Prix et stock</h2></div><div class="form-grid">
          <div class="field"><label>Prix de vente</label><input value="${nouveau ? '' : p.prix.toFixed(2).replace('.', ',') + ' $'}" placeholder="0,00 $"></div>
          <div class="field"><label>Prix barré <span>(facultatif)</span></label><input value="${!nouveau && p.avant ? p.avant.toFixed(2).replace('.', ',') + ' $' : ''}" placeholder="0,00 $"></div>
          <div class="field"><label>Quantité en stock</label><input value="${nouveau ? '' : (id === 'kit' ? stockKit() : STOCK[id])}"></div>
          <div class="field"><label>Alerte de stock faible</label><input value="${nouveau ? '5' : '5'}"><span class="hint">Vous recevez un courriel sous ce seuil</span></div>
        </div></div>
        <div class="card"><div class="card__head"><h2>Fiche détaillée</h2></div><div class="form-grid">
          <div class="field full"><label>Ingrédients clés</label><div class="tagbox">${nouveau ? '' : p.ingredients.map((x) => `<span class="chip">${x[0]} ${ic('fermer', 'i--s')}</span>`).join('')}<input style="border:0;outline:0;background:none;height:30px;flex:1;min-width:120px" placeholder="Ajouter un ingrédient"></div></div>
          <div class="field full"><label>Liste INCI complète</label><textarea>${val(p.inci)}</textarea></div>
          <div class="field full"><label>Mode d'emploi</label><textarea>${nouveau ? '' : p.emploi.map((e, i) => `${i + 1}. ${e[1]}`).join('\n')}</textarea></div>
          <div class="field full"><label>Précautions</label><textarea>${val(p.precautions)}</textarea></div>
        </div></div>
        <div class="card"><div class="card__head"><h2>Référencement Google</h2></div><div class="form-grid">
          <div class="field full"><label>Titre de la page</label><input value="${nouveau ? '' : p.nom + ' ' + p.format + ' | RICCI'}"><span class="hint"><span>Idéalement moins de 60 caractères</span><span>${nouveau ? 0 : (p.nom + ' ' + p.format + ' | RICCI').length} / 60</span></span></div>
          <div class="field full"><label>Description pour les moteurs de recherche</label><textarea style="height:80px">${nouveau ? '' : p.accroche.slice(0, 150)}</textarea><span class="hint"><span>Moins de 160 caractères</span><span>${nouveau ? 0 : Math.min(150, p.accroche.length)} / 160</span></span></div>
        </div></div>
      </div>
      <div style="display:grid;gap:16px;position:sticky;top:96px">
        <div class="card"><div class="card__head"><h2>Publication</h2>${nouveau ? '<span class="badge">Brouillon</span>' : '<span class="badge badge--success">Publié</span>'}</div>
          <label class="setting" style="grid-template-columns:1fr auto"><div><b>Visible dans la boutique</b><p>Désactivez pour cacher le produit sans le supprimer</p></div><button class="switch" type="button" role="switch" aria-checked="${!nouveau}" data-switch></button></label>
          <label class="setting" style="grid-template-columns:1fr auto"><div><b>Mettre en avant sur l'accueil</b><p>Apparaît dans « La sélection RICCI »</p></div><button class="switch" type="button" role="switch" aria-checked="${!nouveau}" data-switch></button></label>
        </div>
        <div class="card"><div class="card__head"><h2>Fiche complète</h2><b>${nouveau ? '0 %' : '100 %'}</b></div><div class="meter" style="margin-bottom:16px"><i style="width:${nouveau ? 4 : 100}%"></i></div>
          <ul class="check-list">${['Nom et photo principale', 'Prix et contenance', 'Description et bienfaits', 'Ingrédients clés et liste INCI', "Mode d'emploi et précautions", 'Disponibilité et stock'].map((t) => `<li class="${nouveau ? 'todo' : 'ok'}">${ic(nouveau ? 'alerte' : 'coche')} ${t}</li>`).join('')}</ul></div>
        ${nouveau ? '' : `<div class="card"><div class="card__head"><h2>Aperçu dans la boutique</h2></div><img src="${img(p.img)}" alt="" style="border-radius:16px;aspect-ratio:1;object-fit:cover;width:100%"><p style="font:400 22px/1.2 var(--serif);margin-top:12px">${p.nom}</p><p class="small muted">${p.notes}</p><p class="price" style="margin-top:6px">${argent(p.prix)}</p></div>`}
      </div>
    </div>`;
  };

  V.clients = () => {
    const vus = {};
    COMMANDES.forEach((c) => { const v = vus[c.client] || (vus[c.client] = { ...c, n: 0, depense: 0 }); v.n++; if (c.st !== 'annulee') v.depense += c.total; });
    const liste = Object.values(vus);
    return head('Boutique', 'Clients', `${liste.length} clients, dont 7 inscrits à l'infolettre`, `<button class="btn btn--secondary btn--m" type="button" data-toast-msg="Liste des abonnés exportée">${ic('telecharger')} Exporter les abonnés</button>`) +
    `<div class="card" style="padding-bottom:0"><div class="tbl-wrap" style="margin-top:-24px"><table class="tbl"><thead><tr><th>Client</th><th>Téléphone</th><th class="num">Commandes</th><th class="num">Total dépensé</th><th>Infolettre</th><th>Dernière commande</th></tr></thead><tbody>
    ${liste.map((c, i) => `<tr data-href="#commande/${c.no}"><td class="who"><b>${c.client}</b><small>${c.mail}</small></td><td>${c.tel}</td><td class="num">${c.n}</td><td class="num">${argent(c.depense)}</td><td>${i % 3 === 2 ? '<span class="badge">Non</span>' : '<span class="badge badge--success">Oui, consentement donné</span>'}</td><td>${c.date}</td></tr>`).join('')}
    </tbody></table></div></div>
    <p class="xs muted">Les renseignements des clients sont visibles uniquement par les comptes autorisés. Une demande d'accès ou de suppression se traite depuis la fiche du client.</p>`;
  };

  V.journal = () => {
    const st = (i) => i === 9 ? ['Programmé', 'info', '2 déc., 9 h'] : i === 2 ? ['Brouillon', '', 'Modifié hier'] : ['Publié', 'success', (12 - i) + ' nov.'];
    return head('Contenu', 'Texture News', `${ARTICLES.length} articles et vidéos`, `<a class="btn btn--primary btn--m" href="#article">${ic('plus')} Nouvel article</a>`) +
    `<div class="card" style="padding-bottom:0"><div class="tabs" style="margin:-8px -24px 0;padding:0 16px"><span class="tab" aria-selected="true">Tous <span>${ARTICLES.length}</span></span><span class="tab">Publiés <span>8</span></span><span class="tab">Brouillons <span>1</span></span><span class="tab">Programmés <span>1</span></span></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Article</th><th>Rubrique</th><th>Format</th><th>Statut</th><th class="num">Lectures</th><th></th></tr></thead><tbody>
    ${ARTICLES.map((a, i) => { const s = st(i); return `<tr data-href="#article"><td><span class="prod-cell"><img class="thumb" style="width:64px;height:48px" src="${img(a.img)}" alt=""><span><b style="font-size:17px">${a.titre}</b><small class="muted">${s[2]}</small></span></span></td><td>${a.rub}</td><td>${a.type === 'Vidéo' ? ic('video', 'i--s') + ' Vidéo' : 'Article'} · ${a.duree}</td><td><span class="badge ${s[1] ? 'badge--' + s[1] : ''}">${s[0]}</span></td><td class="num">${s[0] === 'Publié' ? 120 + ((i * 97) % 300) : '-'}</td><td>${ic('chevron-droite', 'i--s')}</td></tr>`; }).join('')}
    </tbody></table></div></div>`;
  };

  V.article = () => `<a class="back" href="#journal">${ic('fleche-gauche', 'i--s')} Texture News</a>` +
    head('Brouillon enregistré il y a 2 minutes', 'Modifier l\'article', '', `<a class="btn btn--secondary btn--m" href="../article.html" target="_blank" rel="noopener">${ic('oeil')} Aperçu</a><button class="btn btn--secondary btn--m" type="button" data-toast-msg="Publication programmée le 2 décembre à 9 h">${ic('calendrier')} Programmer</button><button class="btn btn--primary btn--m" type="button" data-toast-msg="Article publié dans Texture News">Publier</button>`) +
    `<div class="grid-3-1">
      <div class="editor">
        <div class="editor__bar" role="toolbar" aria-label="Mise en forme">${[['titre', 'Intertitre'], ['gras', 'Gras'], ['italique', 'Italique'], ['liste', 'Liste'], ['citation', 'Citation']].map(([i, l]) => `<button type="button" aria-label="${l}">${ic(i)}</button>`).join('')}<span class="sep"></span>${[['image', 'Image'], ['video', 'Vidéo'], ['lien', 'Lien'], ['colis', 'Produit']].map(([i, l]) => `<button type="button" aria-label="Insérer : ${l}">${ic(i)}</button>`).join('')}</div>
        <div class="editor__body">
          <div class="editor__title" contenteditable="true" role="textbox" aria-label="Titre de l'article">Un soin en famille : adapter la routine aux enfants</div>
          <div class="block"><p>Des séances plus courtes, des gestes plus doux et un moment partagé : prendre soin des cheveux de ses enfants, c'est aussi leur transmettre une relation positive à leur couronne.</p></div>
          <div class="block block--media"><div class="media"><img src="${img('famille')}" alt=""></div><input style="border:0;background:none;font-size:13px;color:var(--muted);outline:0" value="Légende : un moment de soin partagé, le dimanche soir." aria-label="Légende de l'image"></div>
          <div class="block"><h3 class="h3">Des séances plus courtes</h3><p style="margin-top:10px">Mieux vaut trois petites séances de vingt minutes qu'une longue séance qui fatigue tout le monde. Travaillez par sections et faites des pauses.</p></div>
          <div class="block"><div class="embed">${ic('video')}<div style="flex:1"><b style="display:block">Vidéo : le rituel, à la maison</b><span class="muted">youtube.com/watch?v=ricci-rituel · 0:18</span></div><span class="badge badge--info">Hébergée sur YouTube</span></div><p class="xs muted" style="margin-top:8px">Les vidéos sont hébergées sur YouTube ou Vimeo pour garder le site rapide.</p></div>
          <div class="block"><div class="embed">${ic('colis')}<div style="flex:1"><b style="display:block">Produit cité : Crème hydratante & nourrissante</b><span class="muted">Affiche la carte produit avec le bouton d'ajout au panier</span></div></div></div>
          <p class="muted" style="padding:0 14px">Écrivez la suite, ou tapez « / » pour insérer un bloc.</p>
        </div>
      </div>
      <div style="display:grid;gap:16px;position:sticky;top:96px">
        <div class="card"><div class="card__head"><h2>Réglages de l'article</h2></div><div style="display:grid;gap:16px">
          <div class="field"><label>Rubrique</label><select>${RUBRIQUES.map((r) => `<option${r === 'Routines' ? ' selected' : ''}>${r}</option>`).join('')}</select></div>
          <div class="field"><label>Image de couverture</label><img src="${img('famille')}" alt="" style="border-radius:14px;aspect-ratio:16/10;object-fit:cover;width:100%"></div>
          <div class="field"><label>Produits liés</label><div class="tagbox"><span class="chip">La crème ${ic('fermer', 'i--s')}</span><span class="chip">Le kit ${ic('fermer', 'i--s')}</span></div></div>
        </div></div>
        <div class="card"><div class="card__head"><h2>Référencement Google</h2><span class="badge badge--success">Bon</span></div><div style="display:grid;gap:14px">
          <div class="field"><label>Titre SEO</label><input value="Routine capillaire pour enfants : nos repères | RICCI"><span class="hint"><span></span><span>51 / 60</span></span></div>
          <div class="field"><label>Méta-description</label><textarea style="height:96px">Séances courtes, gestes doux, bons produits : nos repères pour prendre soin des cheveux crépus, frisés et bouclés des enfants.</textarea><span class="hint"><span></span><span>129 / 160</span></span></div>
        </div></div>
      </div>
    </div>`;

  V.medias = () => {
    const images = Object.keys(IMG);
    const films = FILMS.map((f) => f.id);
    return head('Contenu', 'Médiathèque', `${images.length} images et ${films.length} vidéos`, `<button class="btn btn--primary btn--m" type="button" data-toast-msg="Choisissez des fichiers à téléverser">${ic('televerser')} Téléverser</button>`) +
    `<p class="note">${ic('eclat')}<span>Les images sont optimisées en WebP. Pour les vidéos de plus de quelques secondes, préférez YouTube ou Vimeo et collez simplement le lien dans l'article : le site reste rapide sur mobile.</span></p>
    <div class="card"><div class="media-grid">
      ${films.map((id) => { const f = FILMS.find((x) => x.id === id); return `<div class="media-tile"><div class="media"><img src="${affiche(id)}" alt=""><span class="badge badge--info">${ic('video', 'i--s')} ${f.duree}</span></div><b>${id}.mp4</b><small>Vidéo 1080 x 1920 · à héberger sur YouTube</small></div>`; }).join('')}
      ${images.map((k) => `<div class="media-tile"><div class="media"><img src="${img(k)}" alt="" loading="lazy"></div><b>${IMG[k]}.webp</b><small>Image WebP · texte alternatif ajouté</small></div>`).join('')}
      <div class="dropzone" style="aspect-ratio:1">${ic('televerser')}<span>Glisser des fichiers ici</span></div>
    </div></div>`;
  };

  V.reception = () => {
    const sw = (on, dis) => `<button class="switch" type="button" role="switch" aria-checked="${on}" data-switch ${dis ? 'disabled' : ''}></button>`;
    return head('Réglages', 'Réception et paiements', 'Activez ou désactivez les options proposées aux clients au moment de la commande.') +
    `<div class="grid-2">
      <div class="card"><div class="card__head"><h2>Modes de réception</h2></div>
        <div class="setting"><span class="ico">${ic('boutique')}</span><div><b>Ramassage local à Chicoutimi</b><p>Gratuit · prêt sous 24 à 48 h · mar. au sam., 10 h à 18 h</p></div><div class="setting__right"><a class="small" href="#reception" style="text-decoration:underline">Modifier</a>${sw(true)}</div></div>
        <div class="setting"><span class="ico">${ic('camion')}</span><div><b>Livraison locale</b><p>6,00 $ · Chicoutimi, Jonquière, La Baie · 2 à 3 jours</p></div><div class="setting__right"><a class="small" href="#reception" style="text-decoration:underline">Modifier</a>${sw(true)}</div></div>
        <div class="setting"><span class="ico">${ic('colis')}</span><div><b>Expédition Québec et Canada</b><p>12,00 $ · Postes Canada avec suivi · 3 à 7 jours</p></div><div class="setting__right"><a class="small" href="#reception" style="text-decoration:underline">Modifier</a>${sw(true)}</div></div>
      </div>
      <div class="card"><div class="card__head"><h2>Paiements</h2></div>
        <div class="setting"><span class="ico">${ic('carte')}</span><div><b>Carte, Apple Pay, Google Pay</b><p>WooPayments · compte au nom de RICCI <span class="badge badge--warning" style="margin-left:6px">Mode test</span></p></div><div class="setting__right">${sw(true)}</div></div>
        <div class="setting"><span class="ico">${ic('courriel')}</span><div><b>Virement Interac</b><p>Instructions envoyées par courriel · commande en attente jusqu'à réception</p></div><div class="setting__right">${sw(true)}</div></div>
        <div class="setting"><span class="ico">${ic('boutique')}</span><div><b>Paiement au retrait</b><p>Proposé uniquement pour le ramassage local</p></div><div class="setting__right">${sw(false)}</div></div>
        <p class="note note--warn" style="margin-top:16px">${ic('cadenas')}<span>Les paiements réels s'activent après votre autorisation écrite et une commande test réussie. <a href="#guide" style="text-decoration:underline">Voir la procédure</a></span></p>
      </div>
      <div class="card"><div class="card__head"><h2>Courriels automatiques</h2></div>
        ${[['Nouvelle commande', 'Vous êtes prévenue à chaque commande', true], ['Confirmation au client', 'Récapitulatif et instructions de paiement', true], ['Commande prête au retrait', 'Avec l\'adresse et les horaires du point de retrait', true], ['Commande expédiée', 'Avec le numéro de suivi Postes Canada', true], ['Stock faible', 'Quand un produit passe sous le seuil d\'alerte', true]].map(([t, d, on]) => `<div class="setting" style="grid-template-columns:1fr auto"><div><b>${t}</b><p>${d}</p></div>${sw(on)}</div>`).join('')}
      </div>
      <div class="card"><div class="card__head"><h2>Taxes et devise</h2><span class="lock">${ic('cadenas')} Réservé à l'administrateur</span></div>
        <div class="kv"><div><span>Devise</span><b>Dollar canadien (CAD)</b></div><div><span>TPS</span><b>5 %</b></div><div><span>TVQ</span><b>9,975 %</b></div><div><span>Prix affichés</span><b>Hors taxes, taxes calculées au paiement</b></div></div>
        <p class="xs muted" style="margin-top:16px">Pour modifier ces réglages, contactez votre développeur : ils touchent à la configuration technique de la boutique.</p>
      </div>
    </div>`;
  };

  V.guide = () => head('Réglages', 'Guide et procédures', 'Les gestes du quotidien, expliqués pas à pas.') +
    `<div class="guide-grid">
      ${[['crayon', 'Modifier un produit', ['Ouvrez Produits et stock.', 'Cliquez sur le produit.', 'Modifiez le texte, le prix ou les photos.', 'Cliquez sur Enregistrer.']],
        ['colis', 'Mettre à jour le stock', ['Ouvrez Produits et stock.', 'Utilisez les boutons + et - de la crème et de l\'huile.', 'Le stock du kit se met à jour seul.', 'Quand un kit est vendu, retirez 1 crème et 1 huile.']],
        ['recu', 'Traiter une commande', ['Ouvrez la commande depuis Commandes.', 'Interac : vérifiez le virement puis confirmez le paiement.', 'Préparez les produits.', 'Marquez la commande prête : le client est prévenu.']],
        ['journal', 'Publier dans Texture News', ['Cliquez sur Nouvel article.', 'Ajoutez un titre, une image et le texte.', 'Collez le lien YouTube pour une vidéo.', 'Publiez ou programmez la date.']],
        ['image', 'Ajouter des photos', ['Ouvrez la Médiathèque.', 'Glissez vos images dans la zone prévue.', 'Ajoutez une courte description de l\'image.', 'Utilisez-la dans un produit ou un article.']],
        ['bouclier', 'Bonnes pratiques de sécurité', ['Gardez un mot de passe unique et long.', 'Activez la double authentification.', 'Ne partagez jamais vos accès par message.', 'Déconnectez-vous sur un ordinateur partagé.']]].map(([i, t, s]) => `<div class="card guide"><span class="kpi__ico">${ic(i)}</span><h2 style="font:400 24px/1.2 var(--serif);margin:0">${t}</h2><ol>${s.map((x) => `<li>${x}</li>`).join('')}</ol></div>`).join('')}
    </div>
    <div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap"><span class="kpi__ico" style="width:48px;height:48px">${ic('aide')}</span><div style="flex:1"><b style="font-size:15px">Besoin d'aide technique ?</b><p class="small muted">Votre développeur s'occupe des mises à jour, des sauvegardes et des réglages techniques.</p></div><a class="btn btn--secondary btn--m" href="mailto:support@riccicosmetics.ca">${ic('courriel')} Écrire au support</a></div>`;

  /* ---------------- Routeur ---------------- */
  function route() {
    const [nom, arg] = (location.hash.slice(1) || 'tableau').split('/');
    const f = V[nom] || V.tableau;
    vue.innerHTML = f(arg);
    const actif = { commande: 'commandes', produit: 'produits', article: 'journal' }[nom] || nom;
    $$('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === actif));
    document.title = ($('h1', vue)?.textContent || 'Gestion').trim() + ' | Gestion RICCI';
    $('#menu').classList.remove('is-open');
    majCompteur(); scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  route();

  document.addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-href]'); if (tr && !e.target.closest('a,button')) { location.hash = tr.dataset.href; return; }
    const sw = e.target.closest('[data-switch]'); if (sw && !sw.disabled) { const on = sw.getAttribute('aria-checked') !== 'true'; sw.setAttribute('aria-checked', String(on)); toast(on ? 'Option activée' : 'Option désactivée'); return; }
    const tm = e.target.closest('[data-toast-msg]'); if (tm) { toast(tm.dataset.toastMsg); return; }
    if (e.target.closest('[data-adm-menu]')) { $('#menu').classList.toggle('is-open'); return; }
    const st = e.target.closest('[data-stock]');
    if (st) {
      const id = st.dataset.stock; STOCK[id] = Math.max(0, STOCK[id] + Number(st.dataset.d));
      $(`[data-stock-val="${id}"]`).textContent = STOCK[id];
      const k = $('[data-stock-kit] b'); if (k) k.textContent = stockKit();
      return;
    }
    const maj = (no, st2, label, icone) => { const c = COMMANDES.find((x) => String(x.no) === no); c.st = st2; (c.hist = c.hist || []).push([ic(icone), label, "À l'instant"]); route(); toast(label); };
    const p = e.target.closest('[data-payer]'); if (p) { maj(p.dataset.payer, 'preparation', 'Paiement reçu, commande en préparation', 'coche'); return; }
    const pr = e.target.closest('[data-prete]'); if (pr) { const c = COMMANDES.find((x) => String(x.no) === pr.dataset.prete); maj(pr.dataset.prete, c.rec === 'retrait' ? 'prete' : 'expediee', c.rec === 'retrait' ? 'Commande prête, client prévenu' : 'Commande expédiée, suivi envoyé', 'colis'); return; }
    const te = e.target.closest('[data-terminer]'); if (te) { maj(te.dataset.terminer, 'terminee', 'Commande retirée par le client', 'coche'); }
  });
  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-filtre-cmd]')) { const v = e.target.value.toLowerCase(); $$('[data-lignes-cmd] tr').forEach((r) => { r.style.display = !v || (r.dataset.txt || '').includes(v) ? '' : 'none'; }); }
  });
})();
