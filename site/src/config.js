// Tout le contenu du site est ici : pour l'adapter à une autre paroisse, ne modifier que ce fichier
// (et remplacer les photos dans public/images).

const config = {
  marque: {
    nom: 'Notre-Dame des Flamboyants',
    court: 'Flamboyants',
    sousTitre: 'Paroisse catholique · Riviera 4',
    motSymbole: ['Notre-Dame', 'des Flamboyants'],
    quartier: 'Riviera 4',
    depuis: 1998,
  },

  couleurs: {
    ebene: '#22180f',
    terre: '#4a3324',
    brun: '#6b5443',
    argile: '#8f5a2e',
    caramel: '#c08a55',
    sable: '#ead9bf',
    creme: '#f7f0e4',
    lin: '#fbf8f2',
    olive: '#4f5a30',
    braise: '#a6461f',
    or: '#e0a84a',
    blanc: '#ffffff',
  },

  contact: {
    telephone: '07 00 00 00 00',
    telephoneLien: '+2250700000000',
    whatsapp: '2250700000000',
    email: 'secretariat@ndflamboyants.demo',
    adresse: 'Allée des Flamboyants, Riviera 4',
    ville: 'Cocody, Abidjan',
    repere: 'Derrière le grand flamboyant, à côté de l’école primaire',
  },

  demo: 'Site de démonstration',

  utilitaire: [
    { label: 'Annonces', lien: '#agenda' },
    { label: 'Horaires des messes', lien: '#horaires' },
    { label: 'Sacrements', lien: '#sacrements' },
    { label: 'Contact', lien: '#infos' },
  ],
  navigation: [
    { label: 'La paroisse', lien: '#paroisse' },
    { label: 'Horaires', lien: '#horaires' },
    { label: 'Agenda', lien: '#agenda' },
    { label: 'Dons', lien: '#dons' },
    { label: 'Contact', lien: '#infos' },
  ],
  boutonDon: 'Faire un don',
  boutonMesse: 'Demander une messe',

  hero: {
    titre: ['Une maison ouverte,', 'une famille qui prie.'],
    texte:
      'Paroisse catholique de la Riviera 4. Chaque jour, une messe ; chaque semaine, une communauté qui chante, partage et accueille.',
    image: '/images/nef.jpg',
    alt: 'Nef d’église baignée de lumière, bancs en bois et vitraux',
    boutonAgenda: 'Voir l’agenda',
    prochaine: 'Prochaine messe',
  },

  // Planning des messes : 0 = dimanche … 6 = samedi. [heure, minute, précision]
  planning: {
    0: [[6, 30, ''], [8, 30, 'messe des familles'], [10, 30, 'messe des jeunes'], [18, 0, '']],
    1: [[6, 30, ''], [18, 30, '']],
    2: [[6, 30, ''], [18, 30, '']],
    3: [[6, 30, ''], [18, 30, '']],
    4: [[6, 30, ''], [18, 30, '']],
    5: [[6, 30, ''], [18, 30, '']],
    6: [[7, 0, ''], [18, 30, 'messe anticipée du dimanche']],
  },

  horaires: {
    label: 'Horaires',
    titre: 'Venir prier',
    blocs: [
      {
        titre: 'Messes en semaine',
        lignes: [
          { jours: [1, 2, 3, 4, 5], quand: 'Du lundi au vendredi', heures: '6 h 30 et 18 h 30' },
          { jours: [6], quand: 'Le samedi', heures: '7 h 00 et 18 h 30 (anticipée)' },
        ],
      },
      {
        titre: 'Le dimanche',
        lignes: [
          { jours: [0], quand: 'Matin', heures: '6 h 30 · 8 h 30 (familles) · 10 h 30 (jeunes)' },
          { jours: [0], quand: 'Soir', heures: '18 h 00' },
        ],
      },
      {
        titre: 'Confessions',
        lignes: [
          { jours: [6], quand: 'Le samedi', heures: 'de 16 h à 18 h' },
          { jours: [], quand: 'En semaine', heures: 'sur rendez-vous avec un prêtre' },
        ],
      },
      {
        titre: 'Adoration & chapelet',
        lignes: [
          { jours: [4], quand: 'Le jeudi', heures: 'adoration de 19 h à 21 h' },
          { jours: [0, 1, 2, 3, 4, 5, 6], quand: 'Chaque soir', heures: 'chapelet à 18 h' },
        ],
      },
    ],
    aujourdhui: 'Aujourd’hui',
    boutonIntention: 'Demander une intention de messe',
    boutonPretre: 'Rencontrer un prêtre',
    messagePretre: 'Bonjour, je souhaiterais rencontrer un prêtre de la paroisse. Quand serait-ce possible ?',
    image: '/images/statue.jpg',
    alt: 'Statue blanche de la Vierge Marie couronnée, sur fond sombre',
  },

  vie: {
    label: 'La paroisse',
    titre: ['Une communauté', 'qui vous attend'],
    texte:
      'Depuis 1998, Notre-Dame des Flamboyants rassemble les familles de la Riviera 4 et des quartiers voisins. On y vient pour prier, apprendre, chanter et servir.',
    cartes: [
      {
        titre: 'Sacrements',
        texte:
          'Baptême, première communion, confirmation, mariage, réconciliation, onction des malades : on vous accompagne à chaque étape, sans vous presser.',
        image: '/images/hosties.jpg',
        alt: 'Coupe dorée remplie d’hosties et petite carafe de vin sur une table en bois',
        lien: '#sacrements',
        bouton: 'Préparer un sacrement',
      },
      {
        titre: 'Catéchèse',
        texte:
          'Des enfants dès 7 ans aux adultes qui (re)découvrent la foi : groupes le mercredi et le samedi, catéchuménat le dimanche après la messe de 10 h 30.',
        image: '/images/bible-genoux.jpg',
        alt: 'Bible ouverte posée sur les genoux d’une personne assise sur un banc',
        lien: '#agenda',
        bouton: 'Voir les rencontres',
      },
      {
        titre: 'Chorale & mouvements',
        texte:
          'Chorale Sainte-Cécile, jeunes, légion de Marie, Caritas, servants d’autel : chacun trouve sa place, et la paroisse a besoin de toutes les mains.',
        image: '/images/partitions.jpg',
        alt: 'Partition de chant ouverte dans un recueil rouge, lumières chaudes en arrière-plan',
        lien: '#agenda',
        bouton: 'Rejoindre un groupe',
      },
    ],
    chiffres: [
      { valeur: 1998, suffixe: '', label: 'année de fondation', brut: true },
      { valeur: 2600, suffixe: '', label: 'fidèles chaque dimanche' },
      { valeur: 23, suffixe: '', label: 'mouvements et services' },
      { valeur: 4, suffixe: '', label: 'messes le dimanche' },
    ],
  },

  agenda: {
    label: 'Agenda',
    titre: ['Cette saison', 'à la paroisse'],
    texte: 'Messes, veillées, concerts et journées de solidarité. Un message suffit pour participer ou proposer votre aide.',
    filtres: [
      { id: 'tout', label: 'Tout' },
      { id: 'liturgie', label: 'Liturgie' },
      { id: 'jeunes', label: 'Jeunes' },
      { id: 'chorale', label: 'Chorale' },
      { id: 'solidarite', label: 'Solidarité' },
    ],
    participer: 'Je participe',
    aider: 'Je donne un coup de main',
    evenements: [
      {
        id: 'avent',
        type: 'chorale',
        jour: '13',
        mois: 'déc.',
        jourSemaine: 'Dimanche',
        heure: '19 h 00',
        titre: 'Concert de l’Avent',
        lieu: 'Dans l’église',
        texte: 'La chorale Sainte-Cécile chante l’attente de Noël : chants traditionnels, negro spirituals et cantiques en baoulé. Entrée libre.',
        image: '/images/partitions.jpg',
      },
      {
        id: 'colis',
        type: 'solidarite',
        jour: '19',
        mois: 'déc.',
        jourSemaine: 'Samedi',
        heure: '9 h 00',
        titre: 'Colis de Noël pour les familles',
        lieu: 'Salle paroissiale',
        texte: 'Préparation et distribution des colis de Noël avec la Caritas. On a besoin de bras pour trier, emballer et porter.',
        image: '/images/entraide.jpg',
        aide: true,
      },
      {
        id: 'noel',
        type: 'liturgie',
        jour: '24',
        mois: 'déc.',
        jourSemaine: 'Jeudi',
        heure: '21 h 00',
        titre: 'Veillée et messe de la nuit de Noël',
        lieu: 'Dans l’église et sur le parvis',
        texte: 'Veillée animée par les enfants du catéchisme, puis messe de minuit. Venez tôt : le parvis est équipé d’écrans et de chaises.',
        image: '/images/bougies.jpg',
        une: true,
      },
      {
        id: 'fin-annee',
        type: 'liturgie',
        jour: '31',
        mois: 'déc.',
        jourSemaine: 'Jeudi',
        heure: '22 h 00',
        titre: 'Veillée de prière de fin d’année',
        lieu: 'Dans l’église',
        texte: 'Louange, adoration et action de grâce pour l’année écoulée, jusqu’au premier coup de minuit.',
        image: '/images/banc-croix.jpg',
      },
      {
        id: 'jeunes',
        type: 'jeunes',
        jour: '10',
        mois: 'janv.',
        jourSemaine: 'Dimanche',
        heure: 'Départ 7 h 30',
        titre: 'Journée des jeunes à Grand-Bassam',
        lieu: 'Départ devant l’église',
        texte: 'Messe des jeunes, puis journée de partage et de jeux en bord de mer. Pour les 15–30 ans, inscription auprès des animateurs.',
        image: '/images/bible-genoux.jpg',
      },
      {
        id: 'kermesse',
        type: 'solidarite',
        jour: '17',
        mois: 'janv.',
        jourSemaine: 'Dimanche',
        heure: 'Après la messe de 10 h 30',
        titre: 'Kermesse pour le chantier',
        lieu: 'Cour de la paroisse',
        texte: 'Stands de cuisine, jeux pour enfants et tombola : toute la recette va au chantier de la nouvelle salle paroissiale.',
        image: '/images/briques.jpg',
        aide: true,
      },
    ],
  },

  dons: {
    label: 'Dons & intentions',
    titre: ['Donner, c’est faire', 'vivre la paroisse'],
    texte:
      'Choisissez ce que vous soutenez, on vous répond sur WhatsApp avec les coordonnées. Le montant reste libre et entre vous et le secrétariat.',
    onglets: { don: 'Faire un don', messe: 'Demander une messe' },
    ongletsCourts: { don: 'Un don', messe: 'Une messe' }, // libellés sur petit écran
    causes: [
      {
        id: 'chantier',
        nom: 'Chantier de la salle paroissiale',
        court: 'Salle paroissiale',
        texte: 'Une salle couverte pour le catéchisme, les répétitions de la chorale et les repas de fête.',
        image: '/images/briques.jpg',
        jauge: 64,
        jaugeLabel: 'des travaux financés',
      },
      {
        id: 'caritas',
        nom: 'Caritas : soutien aux familles',
        court: 'Caritas',
        texte: 'Colis alimentaires, frais de scolarité et visites aux malades du quartier.',
        image: '/images/entraide.jpg',
      },
      {
        id: 'entretien',
        nom: 'Entretien de l’église',
        court: 'Entretien',
        texte: 'Électricité, sonorisation, toiture et jardin : la maison de tous a besoin de soins.',
        image: '/images/bancs.jpg',
      },
      {
        id: 'quete',
        nom: 'Quête et vie de la paroisse',
        court: 'Quête',
        texte: 'Pour celles et ceux qui ne peuvent pas venir le dimanche, mais veulent participer.',
        image: '/images/bougies.jpg',
      },
    ],
    frequences: ['Une fois', 'Chaque mois', 'À chaque grande fête'],
    moyens: ['Mobile Money', 'Virement bancaire', 'À la sacristie'],
    intentions: ['Action de grâce', 'Repos de l’âme', 'Santé et guérison', 'Anniversaire', 'Réussite et protection', 'Autre intention'],
    quand: ['Dès que possible', 'Un dimanche', 'En semaine'],
    montant: 'Montant libre : vous l’indiquez au secrétariat, jamais en public.',
    note: 'Un reçu vous est remis pour chaque don. Les offrandes de messe suivent l’usage du diocèse.',
    bouton: 'Envoyer sur WhatsApp',
    incomplet: 'Complétez les champs pour envoyer',
    intro: {
      don: 'Bonjour, je souhaite faire un don à la paroisse Notre-Dame des Flamboyants.',
      messe: 'Bonjour, je souhaite faire célébrer une messe à la paroisse Notre-Dame des Flamboyants.',
    },
    fin: 'Merci de me transmettre la marche à suivre.',
  },

  cure: {
    label: 'Le mot du curé',
    citation: 'Ici, personne n’est de passage.',
    texte: [
      'Que vous veniez chaque matin ou pour la première fois depuis longtemps, cette église est la vôtre. Asseyez-vous, écoutez, chantez si le cœur vous en dit.',
      'Et si vous avez besoin de parler, la porte du presbytère est ouverte. On prendra le temps.',
    ],
    signature: 'Père Emmanuel K.',
    role: 'Curé de la paroisse',
    image: '/images/banc-croix.jpg',
    alt: 'Bancs en bois éclairés par une lumière chaude, une croix en arrière-plan',
    parole: {
      label: 'Parole du jour',
      texte: 'L’Éternel est mon berger : je ne manquerai de rien. Il me fait reposer dans de verts pâturages, il me dirige près des eaux paisibles.',
      reference: 'Psaume 23, 1-2 (traduction Louis Segond)',
    },
  },

  sacrements: {
    label: 'Préparer un sacrement',
    titre: ['Les grandes étapes,', 'pas à pas'],
    texte: 'Chaque démarche commence par un message au secrétariat. On vous indique les rencontres et les papiers à prévoir.',
    liste: [
      {
        titre: 'Baptême',
        delai: 'Prévoir 2 mois',
        texte: 'Deux rencontres de préparation pour les parents, parrain et marraine. Baptêmes le deuxième dimanche du mois.',
      },
      {
        titre: 'Mariage',
        delai: 'Prévoir 6 mois',
        texte: 'Préparation en couple avec un prêtre et des foyers de la paroisse, sur cinq rencontres. Dossier à déposer au secrétariat.',
      },
      {
        titre: 'Première communion',
        delai: 'Deux années de catéchèse',
        texte: 'Pour les enfants inscrits au catéchisme. Célébration chaque année à la fête du Corps et du Sang du Christ.',
      },
      {
        titre: 'Confirmation',
        delai: 'Une année de préparation',
        texte: 'Pour les jeunes à partir de 15 ans et les adultes. Retraite de préparation, puis célébration avec l’évêque.',
      },
      {
        titre: 'Funérailles',
        delai: 'Contact immédiat',
        texte: 'Appelez directement le secrétariat ou le prêtre de permanence : on organise la veillée et la messe avec la famille.',
      },
    ],
    bouton: 'Écrire au secrétariat',
  },

  infos: {
    label: 'Infos pratiques',
    titre: ['Passez', 'nous voir'],
    secretariat: 'Secrétariat paroissial',
    horaires: [
      { jour: 'Lundi', heures: '8 h – 12 h · 15 h – 18 h' },
      { jour: 'Mardi', heures: '8 h – 12 h · 15 h – 18 h' },
      { jour: 'Mercredi', heures: '8 h – 12 h' },
      { jour: 'Jeudi', heures: '8 h – 12 h · 15 h – 18 h' },
      { jour: 'Vendredi', heures: '8 h – 12 h · 15 h – 18 h' },
      { jour: 'Samedi', heures: '9 h – 12 h' },
      { jour: 'Dimanche', heures: 'Après chaque messe' },
    ],
    // plages d'ouverture du secrétariat, 0 = dimanche
    ouverture: {
      0: [],
      1: [[8, 12], [15, 18]],
      2: [[8, 12], [15, 18]],
      3: [[8, 12]],
      4: [[8, 12], [15, 18]],
      5: [[8, 12], [15, 18]],
      6: [[9, 12]],
    },
    ouvert: 'Secrétariat ouvert',
    ferme: 'Secrétariat fermé',
    plan: 'Itinéraire',
    parking: 'Parking dans la cour, entrée par le portail vert.',
  },

  fin: {
    titre: ['Venez comme', 'vous êtes'],
    texte: 'Une question, une intention, l’envie de rejoindre la chorale : écrivez-nous, quelqu’un vous répond.',
    message: 'Bonjour, j’ai une question pour la paroisse Notre-Dame des Flamboyants.',
  },

  footer: {
    texte: 'Paroisse catholique de la Riviera 4, Cocody. Messes chaque jour, une communauté qui chante, partage et accueille.',
    colonnes: [
      { titre: 'Prier', liens: ['Horaires des messes', 'Confessions', 'Adoration', 'Intentions de messe'] },
      { titre: 'Vivre', liens: ['Agenda', 'Catéchèse', 'Chorale Sainte-Cécile', 'Caritas'] },
    ],
    mentions: 'Paroisse fictive',
  },
}

export default config

export const lienWhatsApp = (texte) => `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(texte)}`
