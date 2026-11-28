/* RICCI, maquette V2 : comportements du site. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const page = document.body.dataset.page || '';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const params = new URLSearchParams(location.search);

  /* ---------------- Panier ---------------- */
  const CLE = 'ricci-panier';
  if (!localStorage.getItem(CLE + '-init')) { localStorage.setItem(CLE, JSON.stringify({ kit: 1 })); localStorage.setItem(CLE + '-init', '1'); }
  const panier = {
    lire: () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } },
    ecrire: (p) => { localStorage.setItem(CLE, JSON.stringify(p)); panier.maj(); },
    ajouter: (id, q = 1) => { const p = panier.lire(); p[id] = Math.min(9, (p[id] || 0) + q); panier.ecrire(p); },
    fixer: (id, q) => { const p = panier.lire(); if (q <= 0) delete p[id]; else p[id] = Math.min(9, q); panier.ecrire(p); },
    nombre: () => Object.values(panier.lire()).reduce((a, b) => a + b, 0),
    lignes: () => Object.entries(panier.lire()).filter(([id]) => PRODUITS[id]).map(([id, q]) => ({ p: PRODUITS[id], q, total: PRODUITS[id].prix * q })),
    maj: () => { $$('[data-cart-count]').forEach((e) => { e.textContent = panier.nombre(); }); document.dispatchEvent(new CustomEvent('panier')); },
  };
  window.ricciPanier = panier;
  const RECEPTION = {
    retrait: { nom: 'Ramassage local', detail: 'Chicoutimi, prêt sous 24 à 48 h', prix: 0, ico: 'boutique' },
    locale: { nom: 'Livraison locale', detail: 'Saguenay, 2 à 3 jours ouvrables', prix: 6, ico: 'camion' },
    expedition: { nom: 'Expédition Québec et Canada', detail: 'Postes Canada, 3 à 7 jours ouvrables', prix: 12, ico: 'colis' },
  };
  function totaux(modeId) {
    const st = panier.lignes().reduce((a, l) => a + l.total, 0);
    const rec = st > 0 ? (RECEPTION[modeId] || RECEPTION.retrait).prix : 0;
    const base = st + rec;
    const tps = base * TAXES.tps, tvq = base * TAXES.tvq;
    return { st, rec, tps, tvq, total: base + tps + tvq };
  }

  /* ---------------- Gabarit commun ---------------- */
  const lienNav = (href, txt, cle) => `<a href="${href}"${page === cle ? ' aria-current="page"' : ''}>${txt}</a>`;
  function enTete() {
    const h = `
<a class="skip" href="#contenu">Aller au contenu</a>
<div class="topbar"><div class="topbar__in">
  <span>${ic('repere')} Ramassage local gratuit à Chicoutimi</span>
  <span>${ic('whatsapp')} Conseils personnalisés sur WhatsApp</span>
  <span>${ic('cadenas')} Paiement sécurisé</span>
</div></div>
<header class="site-header">
  <nav class="nav" aria-label="Navigation principale">
    <button class="nav__mobile" type="button" data-menu-open aria-label="Ouvrir le menu">${ic('menu', 'i--l')}</button>
    <div class="nav__links">${lienNav('index.html', 'Accueil', 'accueil')}${lienNav('boutique.html', 'Boutique', 'boutique')}${lienNav('histoire.html', 'Notre histoire', 'histoire')}</div>
    <a class="logo" href="index.html" aria-label="RICCI, accueil"><span class="logo__word">RICCI</span><span class="logo__sub">Soins capillaires</span></a>
    <div class="nav__links nav__links--right">${lienNav('journal.html', 'Texture News', 'journal')}${lienNav('contact.html', 'Contact', 'contact')}
      <a class="chip" href="routine.html" ${page === 'routine' ? 'aria-current="page"' : ''}>${ic('eclat', 'i--s')}<span class="lbl">Ma routine</span></a>
      <a class="cart-pill" href="panier.html">${ic('sac')} Panier <span class="cart-count" data-cart-count>0</span></a></div>
    <a class="nav__mobile" href="panier.html" aria-label="Panier">${ic('sac', 'i--l')}<span class="cart-count" data-cart-count>0</span></a>
  </nav>
</header>
<div class="menu-panel" data-menu-panel role="dialog" aria-modal="true" aria-label="Menu">
  <div class="row" style="justify-content:space-between;margin-bottom:24px"><span class="logo"><span class="logo__word">RICCI</span><span class="logo__sub">Soins capillaires</span></span><button class="icon-btn" type="button" data-menu-close aria-label="Fermer le menu">${ic('fermer')}</button></div>
  <a href="index.html">Accueil</a><a href="boutique.html">Boutique</a><a href="histoire.html">Notre histoire</a><a href="journal.html">Texture News</a><a href="routine.html">Trouver ma routine</a><a href="contact.html">Contact</a><a href="aide.html">Aide & FAQ</a>
  <a class="btn btn--primary" style="margin-top:auto;font-size:14px;font-family:var(--sans)" href="${CONTACT.whatsappLien}" target="_blank" rel="noopener">${ic('whatsapp')} Écrire sur WhatsApp</a>
</div>`;
    document.body.insertAdjacentHTML('afterbegin', h);
  }
  function piedDePage() {
    const f = `
<footer class="site-footer on-dark">
  <div class="wrap">
    <div class="footer__news">
      <div><p class="eyebrow">Texture News · l\'infolettre</p><h2 class="h2">Notre cheveu a une histoire. Recevez <em>chaque nouveau chapitre.</em></h2></div>
      <form class="news-form" data-news novalidate>
        <div class="news-field"><label class="sr-only" for="news-mail">Votre courriel</label><input id="news-mail" type="email" placeholder="Votre courriel" required><button class="btn btn--light btn--m" type="submit">S\'inscrire</button></div>
        <label class="consent"><input type="checkbox" required> J\'accepte de recevoir l\'infolettre RICCI. Inscription volontaire, désinscription en un clic.</label>
        <p class="xs" data-news-msg aria-live="polite" style="color:var(--gold-light)"></p>
      </form>
    </div>
    <div class="footer__cols">
      <div class="footer__brand"><a class="logo logo--light" href="index.html"><span class="logo__word">RICCI</span><span class="logo__sub">Soins capillaires</span></a>
        <p>Soins capillaires pour cheveux crépus, frisés et bouclés, pour les femmes, les hommes et les enfants.</p>
        <p style="color:var(--ivory)">${CONTACT.ville}<br><a href="mailto:${CONTACT.courriel}">${CONTACT.courriel}</a></p></div>
      <div><h3>Explorer</h3><ul><li><a href="index.html">Accueil</a></li><li><a href="boutique.html">Boutique</a></li><li><a href="histoire.html">Notre histoire</a></li><li><a href="journal.html">Texture News</a></li><li><a href="routine.html">Trouver ma routine</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h3>Aide</h3><ul><li><a href="aide.html">Aide & FAQ</a></li><li><a href="politiques.html#livraison">Retrait et livraison</a></li><li><a href="politiques.html#retours">Retours et remboursements</a></li><li><a href="politiques.html#conditions">Conditions de vente</a></li><li><a href="politiques.html#confidentialite">Politique de confidentialité</a></li></ul></div>
      <div><h3>Nous joindre</h3><ul><li><a href="${CONTACT.whatsappLien}" target="_blank" rel="noopener">${ic('whatsapp')} WhatsApp</a></li><li><a href="${CONTACT.instagram}" target="_blank" rel="noopener">${ic('instagram')} Instagram</a></li><li><a href="${CONTACT.facebook}" target="_blank" rel="noopener">${ic('facebook')} Facebook</a></li><li><a href="${CONTACT.tiktok}" target="_blank" rel="noopener">${ic('tiktok')} TikTok</a></li></ul></div>
    </div>
    <p class="footer__big">Plus qu\'un soin, <em>une couronne.</em></p>
    <div class="footer__legal"><span>© 2026 RICCI. Tous droits réservés</span><span>Paiements traités par un prestataire certifié. Aucune donnée de carte conservée sur le site</span></div>
  </div>
</footer>
<nav class="tabbar" aria-label="Navigation mobile"><div class="tabbar__pill">
  <a href="index.html"${page === 'accueil' ? ' aria-current="page"' : ''}>${ic('maison')}<span>Accueil</span></a>
  <a href="boutique.html"${['boutique', 'produit'].includes(page) ? ' aria-current="page"' : ''}>${ic('boutique')}<span>Boutique</span></a>
  <a href="journal.html"${['journal', 'article'].includes(page) ? ' aria-current="page"' : ''}>${ic('journal')}<span>Journal</span></a>
  <a href="contact.html"${page === 'contact' ? ' aria-current="page"' : ''}>${ic('whatsapp')}<span>Contact</span></a>
  <a href="panier.html"${['panier', 'confirmation'].includes(page) ? ' aria-current="page"' : ''}>${ic('sac')}<span>Panier</span><span class="cart-count" data-cart-count>0</span></a>
</div></nav>
`;
    const main = $('main');
    (main || document.body.lastElementChild).insertAdjacentHTML('afterend', f);
  }

  function calques() {
    document.body.insertAdjacentHTML('beforeend', `<div class="lightbox" data-lightbox role="dialog" aria-modal="true" aria-label="Lecture du film">
  <button class="icon-btn lightbox__close" type="button" data-lb-close aria-label="Fermer la vidéo">${ic('fermer')}</button>
  <div class="lightbox__player" data-lb-player></div>
  <div class="lightbox__side" data-lb-side></div>
</div>
<div class="toast" data-toast role="status" aria-live="polite"></div>`);
  }

  /* ---------------- Toast ---------------- */
  let toastT;
  function toast(p, q = 1) {
    const t = $('[data-toast]');
    t.innerHTML = `<img src="${img(p.img)}" alt=""><div><strong style="display:block;font-size:14px">${q > 1 ? q + ' x ' : ''}${esc(p.nom)}</strong><span class="xs" style="opacity:.75">ajouté à votre panier</span></div><a href="panier.html">Voir le panier</a>`;
    t.classList.add('is-visible'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-visible'), 3600);
  }

  /* ---------------- Visionneuse ---------------- */
  let dernierFocus;
  function ouvrirFilm(id, opts = {}) {
    const lb = $('[data-lightbox]');
    const f = FILMS.find((x) => x.id === id);
    const player = $('[data-lb-player]', lb);
    const large = !!opts.boucle;
    player.classList.toggle('is-wide', large);
    const src = large ? boucle(opts.boucle) : film(id);
    const poster = large ? img(opts.affiche || 'kit-lin') : affiche(id);
    player.innerHTML = `<video controls autoplay playsinline poster="${poster}" src="${src}">${!large ? `<track kind="captions" srclang="fr" label="Français" src="${MEDIA}sous-titres/${id}.vtt">` : ''}</video>`;
    const side = $('[data-lb-side]', lb);
    if (large) {
      side.innerHTML = `<p class="eyebrow eyebrow--light">Vidéo</p><h2 class="h2">${esc(opts.titre || 'RICCI en mouvement')}</h2>`;
    } else {
      const p = f.achat && PRODUITS[f.achat];
      side.innerHTML = `<p class="eyebrow eyebrow--light">${esc(f.sur)} · ${f.duree}</p><h2 class="h2">${esc(f.titre)}</h2><p style="color:var(--muted-dark)">${esc(f.texte)}</p>` +
        (p ? `<div class="upsell" style="background:rgba(255,253,249,.08)"><img src="${img(p.img)}" alt=""><div><strong style="font:400 20px/1.15 var(--serif);display:block">${esc(p.nom)}</strong><span class="xs" style="color:var(--muted-dark)">${esc(p.format)}</span></div><span class="price">${argent(p.prix)}</span></div><button class="btn btn--light" type="button" data-add="${p.id}">${ic('sac')} Ajouter au panier</button><a class="link" style="color:var(--gold-light)" href="produit.html?p=${p.id}"><span>Voir la fiche</span>${ic('fleche-droite')}</a>`
          : `<a class="btn btn--light" href="${f.lien[1]}">${esc(f.lien[0])} ${ic('fleche-droite')}</a>`);
    }
    dernierFocus = document.activeElement;
    lb.classList.add('is-open'); document.body.style.overflow = 'hidden';
    $('[data-lb-close]', lb).focus();
  }
  function fermerFilm() {
    const lb = $('[data-lightbox]');
    if (!lb.classList.contains('is-open')) return;
    $('[data-lb-player]', lb).innerHTML = '';
    lb.classList.remove('is-open'); document.body.style.overflow = '';
    if (dernierFocus) dernierFocus.focus();
  }
  window.ricciFilm = ouvrirFilm;

  /* ---------------- Rangée de films ---------------- */
  function rangeeFilms(el) {
    const ids = el.dataset.films ? el.dataset.films.split(',') : FILMS.map((f) => f.id);
    el.innerHTML = ids.map((id) => {
      const f = FILMS.find((x) => x.id === id); const p = f.achat && PRODUITS[f.achat];
      return `<button class="reel" type="button" data-film="${f.id}" aria-label="Regarder le film : ${esc(f.titre)}">
        <img src="${affiche(f.id)}" alt="" loading="lazy">
        <video muted loop playsinline preload="none" data-preview="${film(f.id)}"></video>
        <span class="reel__top"><span class="reel__bars"><i></i></span><span class="reel__dur">${f.duree}</span></span>
        <span class="reel__body"><span class="eyebrow eyebrow--light">${esc(f.sur)}</span><span class="h3">${esc(f.titre)}</span>
        ${p ? `<span class="reel__shop"><img src="${img(p.img)}" alt=""><span>${esc(p.nom)}<br><b>${argent(p.prix)}</b></span></span>` : `<span class="reel__cta"><span class="play-dot">${ic('lecture')}</span> Regarder</span>`}</span>
      </button>`;
    }).join('');
    if (matchMedia('(hover: hover)').matches) {
      $$('.reel', el).forEach((r) => {
        const v = $('video', r); const bar = $('.reel__bars i', r);
        v.addEventListener('timeupdate', () => bar.style.setProperty('--p', v.currentTime / (v.duration || 1)));
        r.addEventListener('mouseenter', () => { if (!v.src) v.src = v.dataset.preview; v.play().then(() => { v.style.opacity = 1; }).catch(() => {}); });
        r.addEventListener('mouseleave', () => { v.pause(); v.style.opacity = 0; });
      });
    }
  }

  /* ---------------- Cartes produit ---------------- */
  function carteProduit(p) {
    const prix = p.avant ? `<span class="price">${argent(p.prix)}</span> <s class="xs muted">${argent(p.avant)}</s>` : `<span class="price">${argent(p.prix)}</span>`;
    return `<article class="prod-card" data-type="${p.type}">
      <div class="media"><a href="produit.html?p=${p.id}" aria-label="${esc(p.nom)}"><img src="${img(p.img)}" alt="${esc(p.nom)}" loading="lazy"><img class="alt" src="${img(p.survol)}" alt="" loading="lazy"></a><span class="chip chip--photo">${esc(p.etiquette)}</span>
      <button class="quick-add" type="button" data-add="${p.id}" aria-label="Ajouter ${esc(p.nom)} au panier">${ic('plus')}</button></div>
      <div class="prod-card__body">
        <div class="prod-card__top"><span class="eyebrow">${esc(p.type)} · ${esc(p.formatCourt)}</span><span class="stock"${p.stock <= 5 ? ' style="color:var(--warning)"' : ''}>${p.stock <= 5 ? 'Plus que ' + p.stock + ' en stock' : 'En stock'}</span></div>
        <a class="prod-card__name" href="produit.html?p=${p.id}">${esc(p.nom)}</a>
        <p class="small muted">${esc(p.notes)}</p>
        <div class="prod-card__foot"><span>${prix}</span><a class="link" href="produit.html?p=${p.id}"><span>Voir le soin</span>${ic('fleche-droite')}</a></div>
      </div></article>`;
  }
  window.ricciCarte = carteProduit;

  /* ---------------- Fiche produit ---------------- */
  function ficheProduit(main) {
    const p = PRODUITS[params.get('p')] || PRODUITS.creme;
    document.title = p.nom + ' | RICCI';
    const titre = p.nom.replace(/(nourrissante|fortifiante|RICCI)$/, '<em>$1</em>');
    const autres = Object.values(PRODUITS).filter((x) => x.id !== p.id);
    const gal = p.galerie.map(([k, alt], i) => `<button type="button" data-g="img" data-src="${img(k)}" data-alt="${esc(alt)}" ${i === 0 ? 'aria-current="true"' : ''} aria-label="Afficher : ${esc(alt)}"><img src="${img(k)}" alt=""></button>`).join('') +
      `<button type="button" data-g="video" data-src="${boucle(p.video.src)}" aria-label="Lire la vidéo : ${esc(p.video.titre)}"><img src="${img(p.video.affiche)}" alt=""><span class="play">${ic('lecture')}</span></button>`;
    const upsell = p.id === 'kit'
      ? `<div class="note">${ic('colis')}<div><strong>Dans le kit</strong><br>${p.contenu.join('<br>')}</div></div>`
      : `<a class="upsell" href="produit.html?p=kit"><img src="${img('kit')}" alt=""><div><span class="eyebrow">Le duo complet</span><strong style="display:block;font:400 21px/1.2 var(--serif)">Kit capillaire RICCI</strong><span class="xs muted">La crème et l\'huile réunies, vous économisez 6 $</span></div><span class="price">${argent(40)}</span></a>`;
    main.innerHTML = `
<section class="wrap" style="padding-block:28px 0"><nav class="crumbs" aria-label="Fil d\'Ariane"><a href="index.html">Accueil</a>${ic('chevron-droite')}<a href="boutique.html">Boutique</a>${ic('chevron-droite')}<span aria-current="page">${esc(p.nom)}</span></nav></section>
<section class="wrap section--tight" style="padding-top:28px">
  <div class="pdp">
    <div class="gallery"><div class="gallery__thumbs" role="list">${gal}</div><div class="gallery__main media" data-g-main><img src="${img(p.img)}" alt="${esc(p.galerie[0][1])}"></div></div>
    <div class="buybox">
      <p class="eyebrow">${esc(p.type)} · ${esc(p.format)}</p>
      <h1 class="display-m">${titre}</h1>
      <div class="chips">${p.besoins.map((b) => `<span class="chip" style="pointer-events:none">${b}</span>`).join('')}</div>
      <p class="lead" style="font-size:16px">${esc(p.accroche)}</p>
      <div class="buybox__price"><span class="price price--l">${argent(p.prix)}</span>${p.avant ? `<s class="muted">${argent(p.avant)}</s><span class="badge badge--gold">Économie de 6 $</span>` : ''}<span class="xs muted">Taxes calculées au paiement</span></div>
      <span class="stock"${p.stock <= 5 ? ' style="color:var(--warning)"' : ''}>${p.stock <= 5 ? 'Plus que ' + p.stock + ' en stock' : 'En stock, prêt au retrait sous 24 à 48 h'}</span>
      <div><p class="small" style="font-weight:500;margin-bottom:10px">Format</p><div class="formats"><span class="chip is-active">${esc(p.format)}</span></div></div>
      <div class="buy-row"><div class="qty" data-qty><button type="button" data-q="-1" aria-label="Diminuer la quantité">${ic('moins', 'i--s')}</button><output aria-live="polite">1</output><button type="button" data-q="1" aria-label="Augmenter la quantité">${ic('plus', 'i--s')}</button></div><button class="btn btn--primary" type="button" data-add="${p.id}" data-add-qty>${ic('sac')} Ajouter au panier</button></div>
      ${upsell}
      <div class="info-rows">
        <div class="info-row">${ic('boutique')} Ramassage local à Chicoutimi <span class="muted">Gratuit</span></div>
        <div class="info-row">${ic('camion')} Livraison locale à Saguenay <span class="muted">6,00 $</span></div>
        <div class="info-row">${ic('colis')} Expédition Québec et Canada <span class="muted">12,00 $</span></div>
        <div class="info-row">${ic('whatsapp')} Une question ? <a class="link" href="${CONTACT.whatsappLien}" style="margin-left:auto"><span>Écrire sur WhatsApp</span></a></div>
      </div>
      <div>
        <details class="acc" open><summary>Description et bienfaits ${ic('plus')}</summary><div class="acc__body"><p>${esc(p.accroche)}</p></div></details>
        <details class="acc"><summary>Ingrédients clés ${ic('plus')}</summary><div class="acc__body"><p>${p.ingredients.map((x) => x[0]).join(' · ')}</p></div></details>
        <details class="acc"><summary>Liste INCI complète ${ic('plus')}</summary><div class="acc__body"><p class="small">${esc(p.inci)}</p></div></details>
        <details class="acc"><summary>Mode d\'emploi ${ic('plus')}</summary><div class="acc__body">${p.emploi.map((e, i) => `<p><b>${i + 1}.</b> ${esc(e[1])}</p>`).join('')}</div></details>
        <details class="acc"><summary>Précautions ${ic('plus')}</summary><div class="acc__body"><p class="small">${esc(p.precautions)}</p></div></details>
      </div>
    </div>
  </div>
</section>
<section class="section bg-cream">
  <div class="wrap">
    <div class="split-head"><div><p class="eyebrow">Ingrédients clés</p><h2 class="display-m" style="margin-top:16px">Ce qu\'il y a <em>dedans.</em></h2></div><p class="muted" style="max-width:380px">Des ingrédients choisis pour les cheveux crépus, frisés et bouclés. La liste INCI complète figure sur la fiche et sur l\'emballage.</p></div>
    <div class="ingredients">${p.ingredients.map(([n, d, k]) => `<div class="ingredient" data-reveal><div class="media"><img src="${img(k)}" alt="" loading="lazy"></div><strong>${esc(n)}</strong><p class="small muted">${esc(d)}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="split-head"><div><p class="eyebrow">Le geste</p><h2 class="display-m" style="margin-top:16px">Trois temps, <em>en douceur.</em></h2></div><button class="btn btn--secondary btn--m" type="button" data-boucle="${p.video.src}" data-boucle-titre="${esc(p.video.titre)}">${ic('lecture')} Voir en vidéo</button></div>
    <div class="howto">${p.emploi.map(([k, t]) => `<div class="howto__step" data-reveal><div class="media"><img src="${img(k)}" alt="" loading="lazy"></div><p>${esc(t)}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section on-dark">
  <div class="wrap">
    <div class="split-head"><div><p class="eyebrow">Complétez la routine</p><h2 class="display-m" style="margin-top:16px">Ils vont <em>ensemble.</em></h2></div><a class="btn btn--outline-light btn--m" href="boutique.html">Toute la boutique ${ic('fleche-droite')}</a></div>
    <div class="prod-grid" style="color:var(--ivory)">${autres.map(carteProduit).join('')}
      <div class="value-card" style="align-content:space-between"><div class="stack" style="--gap:16px"><svg class="i" aria-hidden="true"><use href="#i-eclat"/></svg><h3 class="h3">Pas certaine du bon soin ?</h3><p>Répondez à quatre questions et recevez une routine adaptée à votre texture, à vos besoins et à votre rythme.</p></div><div class="stack" style="--gap:10px"><a class="btn btn--light btn--block" href="routine.html">Trouver ma routine ${ic('fleche-droite')}</a><a class="btn btn--outline-light btn--block" href="${CONTACT.whatsappLien}">${ic('whatsapp')} Demander conseil</a></div></div>
    </div>
  </div>
</section>
<div class="sticky-buy"><div><strong style="font:400 18px/1.1 var(--serif);display:block">${esc(p.court)}</strong><span class="xs muted">${argent(p.prix)}</span></div><button class="btn btn--primary btn--m" type="button" data-add="${p.id}">${ic('sac')} Ajouter</button></div>`;
    // galerie
    const mainG = $('[data-g-main]', main);
    $$('.gallery__thumbs button', main).forEach((b) => b.addEventListener('click', () => {
      $$('.gallery__thumbs button', main).forEach((x) => x.removeAttribute('aria-current')); b.setAttribute('aria-current', 'true');
      mainG.innerHTML = b.dataset.g === 'video' ? `<video autoplay muted loop playsinline controls src="${b.dataset.src}"></video>` : `<img src="${b.dataset.src}" alt="${b.dataset.alt}">`;
    }));
  }

  /* ---------------- Panier / commande ---------------- */
  function pagePanier(main) {
    const zone = $('[data-lignes]', main), resume = $('[data-resume]', main);
    const mode = () => ($('input[name="reception"]:checked', main) || {}).value || 'retrait';
    const rendre = () => {
      const lignes = panier.lignes();
      zone.innerHTML = lignes.length ? lignes.map(({ p, q, total }) => `
        <div class="line-item"><img src="${img(p.img)}" alt=""><div><a class="line-item__name" href="produit.html?p=${p.id}">${esc(p.nom)}</a><p class="xs muted" style="margin-top:4px">${esc(p.format)} · ${argent(p.prix)} l\'unité</p>${p.id === 'kit' ? '<p class="xs" style="color:var(--success);margin-top:4px">Économie de 6 $ par rapport aux soins séparés</p>' : ''}</div>
        <div class="line-item__right"><strong>${argent(total)}</strong><div class="qty"><button type="button" data-set="${p.id}" data-v="${q - 1}" aria-label="Diminuer">${ic('moins', 'i--s')}</button><output>${q}</output><button type="button" data-set="${p.id}" data-v="${q + 1}" aria-label="Augmenter">${ic('plus', 'i--s')}</button></div><button class="remove" type="button" data-set="${p.id}" data-v="0">Retirer</button></div></div>`).join('')
        : `<div class="empty">${ic('sac', 'i--l')}<p class="h3">Votre panier est vide.</p><a class="btn btn--primary" href="boutique.html">Découvrir la boutique ${ic('fleche-droite')}</a></div>`;
      const t = totaux(mode()); const rec = RECEPTION[mode()];
      resume.innerHTML = `
        <div class="summary__items">${lignes.map(({ p, q, total }) => `<div class="summary__item"><img src="${img(p.img)}" alt=""><span>${q} x ${esc(p.nom)}</span><span>${argent(total)}</span></div>`).join('')}</div>
        <div class="summary__rows"><div><span>Sous-total</span><span>${argent(t.st)}</span></div><div><span>${esc(rec.nom)}</span><span>${t.rec ? argent(t.rec) : 'Gratuit'}</span></div><div><span>TPS (5 %)</span><span>${argent(t.tps)}</span></div><div><span>TVQ (9,975 %)</span><span>${argent(t.tvq)}</span></div></div>
        <div class="summary__total"><span>Total</span><span>${argent(t.total)}</span></div>`;
      $$('[data-total-btn]', main).forEach((b) => { b.textContent = 'Confirmer la commande (' + argent(t.total) + ')'; b.disabled = !lignes.length; });
    };
    main.addEventListener('click', (e) => { const b = e.target.closest('[data-set]'); if (b) { panier.fixer(b.dataset.set, +b.dataset.v); rendre(); } });
    main.addEventListener('change', (e) => { if (e.target.name === 'reception') rendre(); if (e.target.name === 'paiement') { $$('[data-pay-detail]', main).forEach((d) => { d.hidden = d.dataset.payDetail !== e.target.value; }); } });
    const form = $('form[data-commande]', main);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let premier = null;
      $$('.field', form).forEach((f) => {
        const i = $('input,select,textarea', f); if (!i) return;
        let ok = i.checkValidity();
        if (i.type === 'tel') ok = ok && /^[+\d\s().-]{10,}$/.test(i.value.trim());
        f.classList.toggle('has-error', !ok); i.setAttribute('aria-invalid', String(!ok));
        if (!ok && !premier) premier = i;
      });
      if (premier) { premier.focus(); return; }
      const t = totaux(mode());
      sessionStorage.setItem('ricci-commande', JSON.stringify({
        no: 'RIC-' + (1049 + Math.floor(Math.random() * 20)), prenom: $('#prenom').value.trim(), courriel: $('#courriel').value.trim(),
        reception: mode(), paiement: ($('input[name="paiement"]:checked', form) || {}).value || 'carte', lignes: panier.lignes().map((l) => [l.p.id, l.q]), total: t.total,
      }));
      location.href = 'confirmation.html';
    });
    document.addEventListener('panier', rendre);
    rendre();
  }

  function pageConfirmation(main) {
    const c = JSON.parse(sessionStorage.getItem('ricci-commande') || 'null') || { no: 'RIC-1049', prenom: 'Aïcha', courriel: 'aicha.b@exemple.ca', reception: 'retrait', paiement: 'interac', lignes: [['kit', 1]], total: 45.99 };
    const interac = c.paiement === 'interac';
    $$('[data-c]', main).forEach((el) => { const k = el.dataset.c; el.textContent = k === 'total' ? argent(c.total) : (c[k] || ''); });
    $('[data-c-recap]', main).innerHTML = c.lignes.map(([id, q]) => { const p = PRODUITS[id]; return `<div class="summary__item"><img src="${img(p.img)}" alt=""><span>${q} x ${esc(p.nom)}</span><span>${argent(p.prix * q)}</span></div>`; }).join('');
    $('[data-c-statut]', main).innerHTML = interac ? '<span class="badge badge--warning">En attente de paiement</span>' : '<span class="badge badge--success">Paiement accepté</span>';
    $('[data-c-paiement]', main).innerHTML = interac
      ? `<li class="is-done"><b>${ic('coche')}</b><div><strong>Commande reçue</strong><p class="small muted">Un courriel de confirmation vient d\'être envoyé à ${esc(c.courriel)}.</p></div></li><li><b>2</b><div><strong>Virement Interac</strong><p class="small muted">Envoyez ${argent(c.total)} à ${CONTACT.courriel} en indiquant le numéro ${c.no}. La commande est préparée dès réception.</p></div></li>`
      : `<li class="is-done"><b>${ic('coche')}</b><div><strong>Paiement accepté</strong><p class="small muted">Un reçu a été envoyé à ${esc(c.courriel)}.</p></div></li><li class="is-done"><b>${ic('coche')}</b><div><strong>Commande en préparation</strong><p class="small muted">Nous préparons vos soins avec attention.</p></div></li>`;
    $('[data-c-reception]', main).innerHTML = c.reception === 'retrait'
      ? `<li><b>3</b><div><strong>Prête au retrait</strong><p class="small muted">Vous recevrez un message quand la commande sera prête : ${CONTACT.retrait}, ${CONTACT.horaires.toLowerCase()}.</p></div></li>`
      : `<li><b>3</b><div><strong>Expédiée</strong><p class="small muted">Vous recevrez le numéro de suivi par courriel.</p></div></li>`;
    panier.ecrire({});
  }

  /* ---------------- Initialisation ---------------- */
  if (!document.body.hasAttribute('data-sans-gabarit')) { enTete(); piedDePage(); }
  calques(); panier.maj();
  $$('[data-films]').forEach(rangeeFilms);
  $$('[data-grille-produits]').forEach((el) => { el.innerHTML = Object.values(PRODUITS).map(carteProduit).join(''); });
  if (page === 'produit') ficheProduit($('main'));
  if (page === 'panier') pagePanier($('main'));
  if (page === 'confirmation') pageConfirmation($('main'));

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) { const p = PRODUITS[add.dataset.add]; const out = add.hasAttribute('data-add-qty') ? $('[data-qty] output') : null; const q = out ? +out.value || +out.textContent : 1; panier.ajouter(p.id, q); toast(p, q); return; }
    const fi = e.target.closest('[data-film]'); if (fi) { ouvrirFilm(fi.dataset.film); return; }
    const bo = e.target.closest('[data-boucle]'); if (bo) { ouvrirFilm(null, { boucle: bo.dataset.boucle, titre: bo.dataset.boucleTitre, affiche: bo.dataset.boucleAffiche }); return; }
    if (e.target.closest('[data-lb-close]') || e.target.matches('[data-lightbox]')) fermerFilm();
    const q = e.target.closest('[data-q]'); if (q) { const o = q.parentElement.querySelector('output'); o.textContent = Math.max(1, Math.min(9, (+o.textContent) + (+q.dataset.q))); }
    if (e.target.closest('[data-menu-open]')) { $('[data-menu-panel]').classList.add('is-open'); document.body.style.overflow = 'hidden'; }
    if (e.target.closest('[data-menu-close]')) { $('[data-menu-panel]').classList.remove('is-open'); document.body.style.overflow = ''; }
    const ch = e.target.closest('[data-filtre]');
    if (ch) {
      const grp = ch.closest('[data-filtres]'); $$('[data-filtre]', grp).forEach((c) => c.setAttribute('aria-pressed', String(c === ch)));
      const cible = $(grp.dataset.filtres); const v = ch.dataset.filtre;
      $$('[data-type]', cible).forEach((it) => { it.style.display = (v === 'tout' || it.dataset.type === v) ? '' : 'none'; });
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { fermerFilm(); $('[data-menu-panel]').classList.remove('is-open'); document.body.style.overflow = ''; } });

  // infolettre
  $$('form[data-news]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault(); const m = $('[data-news-msg]', f);
    m.textContent = f.checkValidity() ? 'Merci ! Un courriel de confirmation vient de vous être envoyé.' : 'Indiquez un courriel valide et cochez la case de consentement.';
  }));
  // formulaires simples
  $$('form[data-valider]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault(); let premier = null;
    $$('.field', f).forEach((fd) => { const i = $('input,select,textarea', fd); if (!i) return; const ok = i.checkValidity(); fd.classList.toggle('has-error', !ok); if (!ok && !premier) premier = i; });
    const cons = $('input[type=checkbox][required]', f); if (cons && !cons.checked && !premier) premier = cons;
    if (premier) { premier.focus(); return; }
    f.hidden = true; const ok = $(f.dataset.valider); if (ok) { ok.classList.add('is-visible'); ok.focus(); }
  }));

  // vidéo d'accueil
  const hv = $('[data-hero-video]');
  if (hv) {
    const mq = matchMedia('(max-width: 860px)');
    const choisir = () => {
      const mobile = mq.matches;
      hv.poster = img(mobile ? 'accueil-mobile' : 'accueil-ordinateur');
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { hv.src = boucle(mobile ? 'portrait-mobile' : 'lumiere-accueil'); hv.play().catch(() => {}); }
    };
    choisir(); mq.addEventListener('change', choisir);
    const t = $('[data-hero-toggle]');
    if (t) t.addEventListener('click', () => { if (hv.paused) { hv.play(); t.innerHTML = ic('pause'); t.setAttribute('aria-label', 'Mettre la vidéo en pause'); } else { hv.pause(); t.innerHTML = ic('lecture'); t.setAttribute('aria-label', 'Lire la vidéo'); } });
  }
  // bandeau défilant : duplication pour boucle continue
  $$('.marquee__track').forEach((t) => { t.innerHTML += t.innerHTML; });
  // apparitions
  const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el) => { el.classList.add('reveal'); io.observe(el); });
  // progression de lecture
  const rp = $('.read-progress i');
  if (rp) {
    const art = $('[data-article]'); const toc = $$('.toc a');
    addEventListener('scroll', () => {
      const r = art.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      rp.style.width = (p * 100) + '%';
      let act = toc[0]; toc.forEach((a) => { const s = $(a.getAttribute('href')); if (s && s.getBoundingClientRect().top < 160) act = a; });
      toc.forEach((a) => a.classList.toggle('is-active', a === act));
    }, { passive: true });
  }
})();
