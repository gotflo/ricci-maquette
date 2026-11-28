/* Données de la maquette RICCI (contenus d'exemple, à valider par la cliente). */
const RACINE = document.documentElement.dataset.racine || '';
const MEDIA = RACINE + 'medias/';
const IMG = {
  'accueil-ordinateur': 'ricci-accueil-ordinateur', 'accueil-mobile': 'ricci-accueil-mobile', 'notre-histoire': 'ricci-notre-histoire',
  huile: 'ricci-huile-de-croissance', creme: 'ricci-creme-hydratante-nourrissante', kit: 'ricci-kit-capillaire',
  'tn-geste': 'ricci-texture-news-geste-de-soin', 'kit-lin': 'ricci-campagne-kit-sur-lin', 'portrait-huile': 'ricci-campagne-portrait-huile',
  profil: 'ricci-campagne-profil-en-mouvement', 'creme-paume': 'ricci-routine-creme-en-paume', meches: 'ricci-routine-separer-les-meches',
  demelage: 'ricci-routine-demelage-des-pointes', vanille: 'ricci-routine-vanille', satin: 'ricci-routine-satin-du-soir',
  'matiere-cheveux': 'ricci-matiere-cheveux', 'matiere-creme': 'ricci-matiere-creme', 'matiere-huile': 'ricci-matiere-huile',
  famille: 'ricci-journal-soin-en-famille', courts: 'ricci-journal-cheveux-courts'
};
const img = (k) => `${MEDIA}images/${IMG[k] || k}.webp`;
const film = (id) => `${MEDIA}films/${id}.mp4`;
const affiche = (id) => `${MEDIA}films/${id}-affiche.jpg`;
const boucle = (n) => `${MEDIA}videos/ricci-${n}.mp4`;

const CONTACT = {
  courriel: 'contact@riccicosmetics.ca',
  whatsapp: '+1 581 447-0450',
  whatsappLien: 'https://wa.me/15814470450',
  instagram: 'https://www.instagram.com/ricci_cosmetics',
  facebook: 'https://www.facebook.com/ricci_cosmetics',
  tiktok: 'https://www.tiktok.com/@ricci_cosmetics',
  ville: 'Chicoutimi, Saguenay, Québec',
  retrait: 'Point de retrait RICCI à Chicoutimi',
  horaires: 'Mardi au samedi, 10 h à 18 h',
};

const TAXES = { tps: 0.05, tvq: 0.09975 };
const argent = (n) => n.toLocaleString('fr-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' $';

const PRODUITS = {
  creme: {
    id: 'creme', nom: 'Crème hydratante & nourrissante', court: 'La crème', type: 'Crème', format: '200 mL', formatCourt: '200 mL', prix: 24, stock: 18,
    img: 'creme', survol: 'matiere-creme', notes: 'Karité · Mangue · Jojoba · Reetha', etiquette: 'Soin hydratant',
    accroche: 'Un soin onctueux qui hydrate, nourrit et adoucit les cheveux. Il aide à améliorer la souplesse et la brillance, facilite le coiffage et limite la casse liée à la manipulation.',
    besoins: ['Hydrater', 'Nourrir', 'Adoucir'],
    galerie: [['creme', 'La crème hydratante & nourrissante, pot de 200 mL'], ['matiere-creme', 'Texture fondante de la crème'], ['creme-paume', 'Une noisette de crème dans la paume'], ['meches', 'Application mèche par mèche']],
    video: { src: 'matieres', affiche: 'matiere-creme', titre: 'Les matières en mouvement' },
    ingredients: [['Beurre de karité', 'Beurre végétal riche et fondant, au cœur de la formule.', 'matiere-creme'], ['Beurre de mangue', 'Beurre végétal à la texture douce et légère.', 'creme-paume'], ['Huile de jojoba', 'Huile végétale fine, proche du sébum naturel.', 'matiere-huile'], ['Reetha', 'Plante traditionnellement utilisée dans les soins capillaires.', 'matiere-cheveux']],
    emploi: [['meches', 'Sur cheveux propres, secs ou humides, séparer en sections.'], ['creme-paume', 'Prélever une quantité adaptée à la longueur et à la densité.'], ['vanille', 'Répartir sur les longueurs et les pointes, puis coiffer.']],
    inci: 'Aqua, Butyrospermum Parkii Butter, Mangifera Indica Seed Butter, Simmondsia Chinensis Seed Oil, Cetearyl Alcohol, Glycerin, Sapindus Mukorossi Fruit Extract, Behentrimonium Methosulfate, Tocopherol, Parfum, Phenoxyethanol, Ethylhexylglycerin.',
    precautions: 'Usage externe uniquement. Éviter le contact avec les yeux ; en cas de contact, rincer abondamment à l\'eau claire. Faire un test sur une petite zone avant la première utilisation. Conserver à l\'abri de la chaleur et de la lumière.',
  },
  huile: {
    id: 'huile', nom: 'Huile capillaire fortifiante', court: 'L\'huile', type: 'Huile', format: '100 mL', formatCourt: '100 mL', prix: 22, stock: 4,
    img: 'huile', survol: 'matiere-huile', notes: 'Ricin · Jojoba · Bhringraj · Vitamine E', etiquette: 'Soin fortifiant',
    accroche: 'Une huile de soin qui nourrit les longueurs et les pointes, apporte souplesse et brillance et accompagne le massage du cuir chevelu. Elle aide à limiter la casse pendant l\'entretien.',
    besoins: ['Nourrir', 'Fortifier', 'Faire briller'],
    galerie: [['huile', 'L\'huile capillaire fortifiante, flacon de 100 mL'], ['matiere-huile', 'Une goutte d\'huile dans la lumière'], ['portrait-huile', 'L\'huile en main'], ['demelage', 'Démêler les pointes après l\'huile']],
    video: { src: 'la-routine', affiche: 'creme-paume', titre: 'La routine en gestes' },
    ingredients: [['Huile de ricin', 'Huile végétale épaisse et riche, idéale pour les pointes.', 'matiere-huile'], ['Huile de jojoba', 'Huile végétale fine et légère.', 'portrait-huile'], ['Bhringraj', 'Plante emblématique des rituels capillaires ayurvédiques.', 'matiere-cheveux'], ['Vitamine E', 'Antioxydant qui protège la formule.', 'huile']],
    emploi: [['portrait-huile', 'Verser quelques gouttes dans le creux de la main.'], ['demelage', 'Répartir sur les longueurs et les pointes, selon les besoins.'], ['meches', 'Masser délicatement le cuir chevelu avec une petite quantité.']],
    inci: 'Ricinus Communis Seed Oil, Simmondsia Chinensis Seed Oil, Eclipta Prostrata Extract, Cocos Nucifera Oil, Tocopherol, Parfum, Limonene.',
    precautions: 'Usage externe uniquement. Éviter le contact avec les yeux. Faire un test sur une petite zone avant la première utilisation. Ne pas avaler. Tenir hors de portée des jeunes enfants.',
  },
  kit: {
    id: 'kit', nom: 'Kit capillaire RICCI', court: 'Le kit', type: 'Kit', format: 'Crème 200 mL + Huile 100 mL', formatCourt: 'Duo 200 + 100 mL', prix: 40, avant: 46, stock: 4,
    img: 'kit', survol: 'kit-lin', notes: 'Le duo complet : la crème et l\'huile', etiquette: 'Le duo complet',
    accroche: 'Découvrez le kit capillaire RICCI, un duo de soins complémentaires pour accompagner votre routine. La crème aide à hydrater, nourrir et adoucir les cheveux, tandis que l\'huile apporte nutrition, souplesse et brillance aux longueurs et aux pointes.',
    besoins: ['Routine complète', 'Hydrater', 'Nourrir'],
    galerie: [['kit', 'Le kit capillaire RICCI : la crème et l\'huile'], ['kit-lin', 'Le duo posé sur un linge de lin'], ['accueil-ordinateur', 'Le duo RICCI présenté en main'], ['creme-paume', 'La crème, premier geste du rituel']],
    video: { src: 'kit-trois-plans', affiche: 'kit', titre: 'Le kit en trois plans' },
    ingredients: [['Beurre de karité', 'Dans la crème : beurre végétal riche et fondant.', 'matiere-creme'], ['Huile de ricin', 'Dans l\'huile : huile végétale riche pour les pointes.', 'matiere-huile'], ['Huile de jojoba', 'Dans les deux soins : huile végétale fine.', 'creme-paume'], ['Bhringraj', 'Dans l\'huile : plante des rituels ayurvédiques.', 'matiere-cheveux']],
    emploi: [['creme-paume', 'Hydrater : la crème sur les longueurs et les pointes.'], ['portrait-huile', 'Nourrir : quelques gouttes d\'huile pour sceller.'], ['vanille', 'Coiffer en douceur : vanilles, tresses ou définition.']],
    inci: 'Voir la liste de chaque soin : crème hydratante & nourrissante et huile capillaire fortifiante.',
    precautions: 'Voir les précautions de chaque soin. Usage externe uniquement.',
    contenu: ['1 crème hydratante & nourrissante de 200 mL', '1 huile capillaire fortifiante de 100 mL'],
  },
};

const FILMS = [
  { id: '05-prendre-soin-reel', titre: 'Prendre soin de sa texture.', sur: 'Nouveau film', duree: '0:20', achat: 'kit', texte: 'Fin d\'après-midi, la lumière entre dans le salon. Le duo RICCI, une noisette de crème, un geste à la fois.' },
  { id: '01-ricci-couronne-reel', titre: 'Plus qu\'un soin, une couronne.', sur: 'Film de marque', duree: '0:15', lien: ['Découvrir notre histoire', 'histoire.html'], texte: 'Votre texture. Votre rituel. Le film qui raconte l\'esprit RICCI.' },
  { id: '02-kit-ricci-reel', titre: 'Le duo essentiel.', sur: 'Kit capillaire', duree: '0:15', achat: 'kit', texte: 'La crème hydratante & nourrissante et l\'huile capillaire, réunies dans un seul kit.' },
  { id: '04-rituel-maison-reel', titre: 'Le rituel, à la maison.', sur: 'Routine', duree: '0:18', achat: 'creme', texte: 'Le matin, sans artifice. Elle choisit son moment, un geste à la fois.' },
  { id: '03-texture-news-reel', titre: 'Texture News.', sur: 'Journal capillaire', duree: '0:18', lien: ['Lire Texture News', 'journal.html'], texte: 'Hydrater, démêler, protéger : notre cheveu a une histoire.' },
];

const ARTICLES = [
  { id: 'racines', rub: 'Histoire des cheveux afro', titre: 'Aux racines de la couronne : une brève histoire des cheveux afro', img: 'profil', type: 'Vidéo', duree: '4 min', film: '03-texture-news-reel', extrait: 'Des coiffures comme langage aux gestes transmis de génération en génération : un premier chapitre pour comprendre d\'où vient notre lien au cheveu.' },
  { id: 'demeler', rub: 'Fibre capillaire', titre: 'Démêler sans casser : ce que la fibre nous apprend', img: 'demelage', type: 'Article', duree: '7 min', extrait: 'Pourquoi les cheveux crépus se nouent-ils plus facilement, et comment adapter le geste pour préserver les longueurs.' },
  { id: 'famille', rub: 'Routines', titre: 'Un soin en famille : adapter la routine aux enfants', img: 'famille', type: 'Article', duree: '6 min', extrait: 'Des séances plus courtes, des gestes plus doux et un moment partagé : nos repères pour les petites couronnes.' },
  { id: 'courts', rub: 'Hydratation', titre: 'Hydrater les cheveux courts sans les alourdir', img: 'courts', type: 'Article', duree: '4 min', extrait: 'Les cheveux courts ont aussi soif : la bonne quantité, le bon moment et le bon ordre des soins.' },
  { id: 'vanilles', rub: 'Rétention de longueur', titre: 'Vanilles et coiffures protectrices : préserver ses longueurs', img: 'vanille', type: 'Article', duree: '5 min', extrait: 'Limiter les manipulations, protéger les pointes : le rôle des coiffures protectrices dans la rétention de longueur.' },
  { id: 'nuit', rub: 'Routines', titre: 'La routine du soir : le satin, allié discret', img: 'satin', type: 'Article', duree: '3 min', extrait: 'Foulard, bonnet ou taie en satin : pourquoi la nuit compte autant que la journée pour vos cheveux.' },
  { id: 'ingredients', rub: 'Ingrédients', titre: 'Karité, mangue, jojoba : lire une liste d\'ingrédients', img: 'matiere-creme', type: 'Article', duree: '6 min', extrait: 'Comprendre l\'ordre des ingrédients et les noms INCI pour choisir ses soins en connaissance de cause.' },
  { id: 'fibre', rub: 'Fibre capillaire', titre: 'Comprendre la fibre : cuticule, cortex et porosité', img: 'matiere-cheveux', type: 'Article', duree: '8 min', extrait: 'Ce qui compose un cheveu, et pourquoi la porosité change la façon dont il reçoit l\'eau et les soins.' },
  { id: 'nutrition', rub: 'Nutrition', titre: 'Hydratation et nutrition : deux besoins, deux gestes', img: 'creme-paume', type: 'Article', duree: '5 min', extrait: 'L\'eau hydrate, les corps gras nourrissent et scellent : comment combiner la crème et l\'huile.' },
  { id: 'sections', rub: 'Routines', titre: 'Travailler par sections : le geste qui change tout', img: 'meches', type: 'Vidéo', duree: '3 min', film: '04-rituel-maison-reel', extrait: 'Quatre, six ou huit sections : diviser pour mieux appliquer, démêler et coiffer.' },
];
const RUBRIQUES = ['Histoire des cheveux afro', 'Fibre capillaire', 'Hydratation', 'Nutrition', 'Rétention de longueur', 'Routines', 'Ingrédients'];
