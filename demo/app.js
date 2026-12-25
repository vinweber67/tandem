// =========================================================================
// MakeItHappen — Moteur de Démo Interactive (Immobilier B2B2C)
// =========================================================================

const state = {
  appMode: 'client', // 'client' | 'pro'
  clientTab: 'timeline', // 'timeline' | 'passeport' | 'budget' | 'communaute'
  selectedStepId: 'pret',
  bankDelayDays: 0,
  diyPaintDays: 0,
  branding: {
    cabinetName: 'Horizon Chasse Immobilier',
    color: '#0f4c5c'
  },
  passport: {
    typeProjet: 'rp', // 'rp' | 'locatif'
    budgetMax: 380000,
    adresse: '42 Rue Vendôme, 69006 Lyon',
    surface: 78,
    dpe: 'F',
    prixFai: 305000,
    copropriete: true,
    travaux: true
  },
  importedDocs: {
    compromis: false,
    pv_ag: false
  },
  highlights: [
    {
      id: 'h1',
      source: 'DPE_Vendome.pdf • Extrait par IA',
      text: 'Classe énergie F (358 kWh/m²/an) : éligible MaPrimeRénov\' Parcours Accompagné. Isolation fenêtres & PAC recommandées.',
      risk: false
    },
    {
      id: 'h2',
      source: 'Simulation_Courtier.pdf • Extrait par IA',
      text: 'Capacité validée à 380 000 € (taux indicatif 3,45 % sur 20 ans, apport 60 000 €).',
      risk: false
    },
    {
      id: 'h3',
      source: 'Compromis (Saisie initiale)',
      text: 'Date limite condition suspensive d\'obtention de prêt : 22 mai 2027 (dans 18 jours).',
      risk: true
    }
  ],
  steps: [
    {
      id: 'cadrage',
      phase: '1. Cadrage & Stratégie',
      name: 'Cahier des charges & validation bancaire',
      baseOffsetDays: -40,
      status: 'done',
      mode: 'dwy',
      benchmark: 'Médiane communauté : 11 jours (218 dossiers)',
      peersCount: 9,
      checklist: [
        { text: 'Valider critères prioritaires (quartier, surface, étage)', done: true },
        { text: 'Obtenir attestation de finançabilité bancaire', done: true },
        { text: 'Définir enveloppe travaux cible', done: true }
      ],
      questions: [
        'Quel est votre compromis acceptable entre emplacement et travaux ?',
        'Gardez-vous une épargne de précaution hors apport ?'
      ],
      media: { title: 'Podcast ImmoLucide — Ép. 42 : Calculer sa vraie capacité d\'achat', duration: 'Extrait 04:15 → 11:30' },
      partner: { role: 'Courtier Partenaire du Cabinet', name: 'Marc Lefèvre — Financement Lyon', note: '4,9/5 • 38 dossiers avec Horizon Chasse' }
    },
    {
      id: 'fiscalite',
      phase: '1. Cadrage & Stratégie',
      name: 'Choix du régime fiscal (LMNP réel / SCI)',
      baseOffsetDays: -32,
      status: 'in_progress',
      mode: 'dwy',
      condition: (p) => p.typeProjet === 'locatif',
      benchmark: 'Médiane communauté : 7 jours',
      peersCount: 11,
      checklist: [
        { text: 'Comparer LMNP au réel vs SCI à l\'IS selon horizon de détention', done: true },
        { text: 'Valider l\'amortissement des travaux et frais de notaire', done: false }
      ],
      questions: [
        'Prévoyez-vous de revendre avant 10 ans ou de transmettre ?',
        'Le bien sera-t-il loué meublé dès la fin des travaux ?'
      ],
      media: { title: 'Vidéo — LMNP Réel vs SCI : le comparatif chiffré 2027', duration: 'Chapitre 2 (8 min)' },
      partner: { role: 'Expert-Comptable Immo (Partenaire)', name: 'Cabinet ComptaPierre Lyon', note: 'Forfait bilan LMNP négocié pour nos clients' }
    },
    {
      id: 'copro',
      phase: '2. Analyse & Offre',
      name: 'Audit copropriété (3 derniers PV d\'AG & charges)',
      baseOffsetDays: -22,
      status: 'done',
      mode: 'dwy',
      condition: (p) => p.copropriete,
      benchmark: 'Médiane communauté : 4 jours • 31 % révèlent un gros travaux voté',
      peersCount: 6,
      checklist: [
        { text: 'Analyser les 3 derniers PV d\'Assemblée Générale', done: true },
        { text: 'Vérifier le montant du fonds travaux loi ALUR et les impayés', done: true },
        { text: 'Identifier les travaux votés à charge vendeur vs acquéreur', done: true }
      ],
      questions: [
        'Un ravalement ou une réfection de toiture a-t-il été évoqué sans être encore voté ?',
        'Quel est le taux d\'impayés de la copropriété ?'
      ],
      media: { title: 'Checklist Vidéo — Repérer les 5 pièges d\'un PV d\'AG en 10 min', duration: '9 min' },
      partner: { role: 'Votre Chasseuse (Inclus mandat)', name: 'Claire Moreau — Horizon Chasse', note: 'Relecture assistée par IA incluse' }
    },
    {
      id: 'compromis',
      phase: '3. Compromis & Sécurisation',
      name: 'Signature du compromis & purge délai SRU (10 j)',
      baseOffsetDays: -12,
      status: 'done',
      mode: 'dfy',
      benchmark: 'Délai légal rétractation : 10 jours incompressibles',
      peersCount: 8,
      checklist: [
        { text: 'Vérifier toutes les conditions suspensives (prêt, urbanisme)', done: true },
        { text: 'Verser le dépôt de garantie (5 %) chez le notaire', done: true },
        { text: 'Purger le délai légal de rétractation de 10 jours', done: true }
      ],
      questions: [
        'Le délai de condition suspensive de prêt est-il d\'au moins 60 jours ?',
        'Les meubles sont-ils listés séparément pour réduire les frais de notaire ?'
      ],
      media: { title: 'Podcast — Les clauses qui sauvent un acquéreur au compromis', duration: '12 min' },
      partner: { role: 'Notaire Acquéreur', name: 'Étude Maître Dupont & Associés', note: 'Brief et pièces synchronisés' }
    },
    {
      id: 'pret',
      phase: '4. Financement & Notaire',
      name: 'Obtention offre de prêt & assurance emprunteur',
      baseOffsetDays: 18,
      affectedByBankDelay: true,
      deadlineOffsetDays: 22,
      status: 'in_progress',
      mode: 'dfy',
      benchmark: 'Délai réel Lyon : 34 jours (médiane sur 142 dossiers)',
      peersCount: 14,
      checklist: [
        { text: 'Transmettre les 3 derniers bulletins de salaire & relevés', done: true },
        { text: 'Comparer la délégation d\'assurance emprunteur (économie ~7 200 €)', done: false },
        { text: 'Obtenir l\'édition de l\'offre de prêt avant le 22 mai', done: false }
      ],
      questions: [
        'Avez-vous demandé l\'exonération des IRA (indemnités de remboursement anticipé) ?',
        'L\'enveloppe travaux est-elle bien débloquée sur factures sans frais intercalaires excessifs ?'
      ],
      media: { title: 'Vidéo — Délégation d\'assurance emprunteur : comment économiser 7 000 €', duration: '6 min' },
      partner: { role: 'Courtier Partenaire du Cabinet', name: 'Marc Lefèvre — Financement Lyon', note: 'Réponse garantie sous 24h • Dossier pré-rempli' }
    },
    {
      id: 'scrivener',
      phase: '4. Financement & Notaire',
      name: 'Acceptation offre (11 j Scrivener) & Acte Authentique',
      baseOffsetDays: 68,
      affectedByBankDelay: true,
      status: 'pending',
      mode: 'dfy',
      benchmark: '11 jours légaux incompressibles après réception offre',
      peersCount: 10,
      checklist: [
        { text: 'Accepter l\'offre de prêt au 11e jour calendrier', done: false },
        { text: 'Organiser la visite de pré-livraison (compteurs, clés)', done: false },
        { text: 'Signer l\'Acte Authentique et récupérer les clés', done: false }
      ],
      questions: [
        'Le déblocage des fonds a-t-il été demandé au moins 10 jours avant l\'acte ?',
        'Le bien est-il bien assuré (MRH / PNO) dès le jour de la signature ?'
      ],
      media: { title: 'Checklist — Les 12 points à vérifier lors de la dernière visite avant notaire', duration: '5 min' },
      partner: { role: 'Notaire Acquéreur', name: 'Étude Maître Dupont & Associés', note: 'Décompte final vérifié automatiquement' }
    },
    {
      id: 'aides_renov',
      phase: '5. Travaux & Rénovation',
      name: 'Dossier MaPrimeRénov\' & Éco-PTZ (DPE E/F/G)',
      baseOffsetDays: 55,
      affectedByBankDelay: true,
      status: 'pending',
      mode: 'dfy',
      condition: (p) => p.travaux && (p.dpe === 'F' || p.dpe === 'E'),
      benchmark: 'Instruction ANAH constatée : 4 à 6 semaines • À lancer AVANT travaux',
      peersCount: 19,
      checklist: [
        { text: 'Planifier l\'audit énergétique réglementaire', done: false },
        { text: 'Vérifier la qualification RGE de chaque artisan retenu', done: false },
        { text: 'Déposer le dossier avant tout démarrage de chantier', done: false }
      ],
      questions: [
        'Les devis mentionnent-ils bien les performances thermiques minimales exigées ?',
        'Avez-vous attendu la confirmation de dépôt avant de signer les bons pour accord ?'
      ],
      media: { title: 'Guide Vidéo — MaPrimeRénov\' 2027 : éviter les 3 erreurs de rejet', duration: '11 min' },
      partner: { role: 'Accompagnateur Rénov\' agréé (Partenaire)', name: 'ÉcoLogis Conseil Lyon', note: 'Montage complet du dossier aides' }
    },
    {
      id: 'travaux_devis',
      phase: '5. Travaux & Rénovation',
      name: 'Sélection devis artisans & lancement chantier',
      baseOffsetDays: 78,
      affectedByBankDelay: true,
      affectedByPaintDiy: true,
      status: 'pending',
      mode: 'dwy',
      condition: (p) => p.travaux,
      benchmark: 'Coût réel constaté à Lyon (rénov. moyenne) : 520 € – 780 €/m²',
      peersCount: 16,
      checklist: [
        { text: 'Comparer 2 devis sur les lots Électricité & Plomberie', done: true },
        { text: 'Vérifier attestations décennales à jour des artisans', done: false },
        { text: 'Valider le planning d\'intervention lot par lot', done: false }
      ],
      questions: [
        'Les pénalités de retard et l\'échéancier d\'acomptes (30/40/30) sont-ils inscrits au devis ?',
        'Quels lots souhaitez-vous garder en DIY (peinture, dépose) pour optimiser le budget ?'
      ],
      media: { title: 'Podcast — Lire un devis artisan et repérer les lignes manquantes', duration: '14 min' },
      partner: { role: 'Architecte d\'intérieur / MOE (Partenaire)', name: 'Atelier Ligne & Pierre', note: '12 chantiers livrés dans les délais' }
    },
    {
      id: 'livraison',
      phase: '6. Livraison & Clés en main',
      name: 'Réception travaux, assurances & emménagement',
      baseOffsetDays: 122,
      affectedByBankDelay: true,
      affectedByPaintDiy: true,
      status: 'pending',
      mode: 'diy',
      benchmark: 'Médiane communauté : 10 jours entre fin chantier et installation',
      peersCount: 7,
      checklist: [
        { text: 'Faire le PV de réception travaux (avec ou sans réserves)', done: false },
        { text: 'Ouvrir compteurs électricité, eau et fibre', done: false },
        { text: 'Partager son bilan réel (délais/coûts) pour aider la communauté', done: false }
      ],
      questions: [
        'Avez-vous conservé la retenue de garantie (5 %) en cas de réserves ?',
        'Toutes les factures acquittées sont-elles archivées dans le Passeport pour la plus-value / LMNP ?'
      ],
      media: { title: 'Checklist — Réussir la réception de chantier sans rien oublier', duration: '4 min' },
      partner: { role: 'Courtier Assurance / Gestion', name: 'Partenaires Horizon Chasse', note: 'Activation assurance PNO / MRH en 5 min' }
    }
  ],
  budgetItems: [
    { id: 'b_prix', label: 'Prix d\'acquisition (FAI)', status: 'Validé', mode: 'dfy', fixed: true, estimated: 305000, committed: 305000 },
    { id: 'b_notaire', label: 'Frais de notaire (~7,8 % ancien)', status: 'Calculé auto', mode: 'dfy', fixed: true, estimated: 23790, committed: 23790 },
    { id: 'b_chasse', label: 'Honoraires Horizon Chasse', status: 'Mandat signé', mode: 'dwy', fixed: true, estimated: 9500, committed: 9500 },
    { id: 'b_elec', label: 'Travaux — Électricité & Plomberie', status: 'Devis reçu', mode: 'dfy', fixed: false, estimated: 16500, committed: 15800 },
    { id: 'b_iso', label: 'Travaux — Fenêtres & Isolation (RGE)', status: 'En attente aides', mode: 'dfy', fixed: false, estimated: 11200, committed: 11200 },
    {
      id: 'b_peinture',
      label: 'Travaux — Peinture & Finitions (78 m²)',
      status: 'Arbitrage possible',
      mode: 'dfy',
      toggleableDiy: true,
      dfyCost: 3800,
      diyCost: 650,
      estimated: 3800,
      committed: 3800
    },
    { id: 'b_imprevus', label: 'Enveloppe imprévus (sécurité)', status: 'Réserve', mode: 'diy', fixed: true, estimated: 3310, committed: 3310 }
  ],
  circle: [
    { name: 'Claire Moreau', role: 'Chasseuse Immobilière (Référente)', access: 'Accès complet', badge: 'brand' },
    { name: 'Thomas Martin', role: 'Co-acquéreur (Conjoint)', access: 'Co-éditeur', badge: 'info' },
    { name: 'Maître Dupont', role: 'Notaire Acquéreur', access: 'Phase 3 & 4 uniquement', badge: 'neutral' }
  ],
  peers: [
    {
      alias: 'Camille & Léo • Lyon 3e',
      project: 'T3 72 m² • Rénovation énergétique',
      step: 'Financement validé (il y a 6 j)',
      stat: 'Délai banque réel : 31 jours • Travaux : 610 €/m²',
      tip: '« Envoyez l\'attestation d\'assurance déléguée dès le dépôt du dossier, ça nous a fait gagner 10 jours sur l\'édition de l\'offre. »'
    },
    {
      alias: 'Julien R. • Villeurbanne',
      project: 'T2 54 m² • Investissement LMNP',
      step: 'Lancement travaux',
      stat: 'Délai banque réel : 39 jours • Travaux : 540 €/m²',
      tip: '« Garder la peinture en DIY nous a économisé 3 200 € tout en gardant un pro RGE pour l\'isolation. »'
    },
    {
      alias: 'Sophie M. • Lyon 7e',
      project: 'T4 88 m² • Résidence principale',
      step: 'En attente offre de prêt',
      stat: 'Délai banque en cours : J+26',
      tip: '« L\'audit des PV d\'AG nous a permis de renégocier 6 000 € sur le prix avant le compromis. »'
    }
  ],
  proClients: [
    { name: 'Famille Martin', project: 'RP • T3 78 m² Lyon 6e (380 k€)', step: 'Offre de prêt', progress: 42, risk: 'warning', riskLabel: 'Prêt J-18', isDemoClient: true },
    { name: 'Nicolas Bernard', project: 'Locatif LMNP • T2 46 m² Lyon 7e', step: 'Audit PV d\'AG', progress: 28, risk: 'success', riskLabel: 'Dans les temps' },
    { name: 'Claire & Hugo V.', project: 'RP • Maison 115 m² Caluire', step: 'Condition suspensive', progress: 64, risk: 'danger', riskLabel: 'Alerte retard J-4' },
    { name: 'Investissement K. Moreau', project: 'Immeuble • 3 lots Villeurbanne', step: 'Devis artisans', progress: 78, risk: 'success', riskLabel: 'Chantier J+5' },
    { name: 'Dr. Amélie Laurent', project: 'RP • T4 96 m² Lyon 2e (Expat)', step: 'Visites & Offre', progress: 20, risk: 'success', riskLabel: '3 visites planifiées' }
  ],
  proPartners: [
    { name: 'Marc Lefèvre — Financement Lyon', role: 'Courtier Crédit & Assurance', briefs: 4 },
    { name: 'Atelier Ligne & Pierre', role: 'Architecte d\'intérieur / MOE', briefs: 3 },
    { name: 'ÉcoLogis Conseil Lyon', role: 'Accompagnateur MaPrimeRénov\'', briefs: 2 },
    { name: 'Cabinet ComptaPierre', role: 'Expert-Comptable LMNP / SCI', briefs: 2 }
  ],
  messages: [
    { author: 'Claire Moreau (Chasseuse)', time: 'Hier 17:40', text: 'Bonjour ! Marc (notre courtier) a bien reçu votre dossier pré-rempli. Il lui manque juste votre dernier avis d\'imposition pour déposer en banque.' }
  ]
};

// Base reference date: May 4, 2027
const BASE_DATE = new Date(2027, 4, 4);

function formatDateFromOffset(daysOffset) {
  const d = new Date(BASE_DATE);
  d.setDate(d.getDate() + daysOffset);
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatEuro(num) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(num);
}

function getVisibleSteps() {
  return state.steps.filter((s) => !s.condition || s.condition(state.passport));
}

function getStepOffset(step) {
  let offset = step.baseOffsetDays;
  if (step.affectedByBankDelay) offset += state.bankDelayDays;
  if (step.affectedByPaintDiy) offset += state.diyPaintDays;
  return offset;
}

function getTotalBudget() {
  return state.budgetItems.reduce((sum, item) => sum + item.committed, 0);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 3400);
}

// =========================================================================
// NAVIGATION & BRANDING
// =========================================================================

function setAppMode(mode) {
  state.appMode = mode;
  document.getElementById('viewClient').classList.toggle('hidden', mode !== 'client');
  document.getElementById('viewPro').classList.toggle('hidden', mode !== 'pro');
  document.getElementById('btnModeClient').classList.toggle('active', mode === 'client');
  document.getElementById('btnModePro').classList.toggle('active', mode === 'pro');
  renderAll();
}

function setClientTab(tab) {
  state.clientTab = tab;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  ['timeline', 'passeport', 'budget', 'communaute'].forEach((id) => {
    document.getElementById(`tab-${id}`).classList.toggle('hidden', id !== tab);
  });
  renderAll();
}

function updateBranding(name, color, swatchEl) {
  if (name !== null) {
    state.branding.cabinetName = name.trim() || 'Votre Cabinet';
  }
  if (color) {
    state.branding.color = color;
    document.documentElement.style.setProperty('--brand', color);
    document.documentElement.style.setProperty('--brand-hover', color);
    document.documentElement.style.setProperty('--brand-soft', color + '18');
    if (swatchEl) {
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      swatchEl.classList.add('active');
    }
  }
  const initials = state.branding.cabinetName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
  document.getElementById('clientCabinetName').textContent = state.branding.cabinetName;
  document.getElementById('proCabinetName').textContent = state.branding.cabinetName;
  document.getElementById('clientBrandInitials').textContent = initials || 'MH';
  document.getElementById('proBrandInitials').textContent = initials || 'MH';
}

// =========================================================================
// INTERACTIVE ACTIONS
// =========================================================================

function setBankDelay(val) {
  state.bankDelayDays = Number(val);
  document.getElementById('delaySlider').value = state.bankDelayDays;
  document.getElementById('delayDaysLabel').textContent =
    state.bankDelayDays === 0 ? '0 jour' : `+${state.bankDelayDays} jours`;
  renderAll();
}

function selectStep(stepId) {
  state.selectedStepId = stepId;
  renderTimeline();
  renderStepDetail();
}

function setStepMode(stepId, mode) {
  const step = state.steps.find((s) => s.id === stepId);
  if (!step) return;
  step.mode = mode;
  renderTimeline();
  renderStepDetail();
  const labels = { diy: 'Faire soi-même (DIY)', dwy: 'Se faire aider (DWY)', dfy: 'Sous-traiter (DFY)' };
  showToast(`Étape « ${step.name} » passée en mode ${labels[mode]}`);
}

function toggleChecklist(stepId, idx) {
  const step = state.steps.find((s) => s.id === stepId);
  if (!step) return;
  step.checklist[idx].done = !step.checklist[idx].done;
  const allDone = step.checklist.every((c) => c.done);
  const someDone = step.checklist.some((c) => c.done);
  step.status = allDone ? 'done' : someDone ? 'in_progress' : 'pending';
  renderAll();
}

function sendPartnerBrief(stepId) {
  const step = state.steps.find((s) => s.id === stepId);
  showToast(`✅ Brief pré-rempli (${state.passport.surface} m², DPE ${state.passport.dpe}, ${state.passport.adresse}) envoyé à ${step.partner.name} !`);
}

function sendDwyMessage() {
  const input = document.getElementById('dwyMsgInput');
  if (!input || !input.value.trim()) return;
  state.messages.push({
    author: 'Vous (Client)',
    time: 'À l\'instant',
    text: input.value.trim()
  });
  input.value = '';
  renderStepDetail();
  showToast('Message envoyé à votre référente Claire Moreau');
}

function updatePassport(key, value) {
  state.passport[key] = value;

  // Recalculate notary fees when price changes
  if (key === 'prixFai') {
    const prixItem = state.budgetItems.find((b) => b.id === 'b_prix');
    const notaireItem = state.budgetItems.find((b) => b.id === 'b_notaire');
    prixItem.estimated = value;
    prixItem.committed = value;
    const fees = Math.round(value * 0.078);
    notaireItem.estimated = fees;
    notaireItem.committed = fees;
  }

  // Ensure selected step is still visible
  const visible = getVisibleSteps();
  if (!visible.some((s) => s.id === state.selectedStepId)) {
    state.selectedStepId = visible[0].id;
  }

  renderAll();
  showToast('Passeport mis à jour : la timeline, le budget et les briefs ont été recalculés.');
}

function toggleBudgetDiy(itemId) {
  const item = state.budgetItems.find((b) => b.id === itemId);
  if (!item || !item.toggleableDiy) return;
  if (item.mode === 'dfy') {
    item.mode = 'diy';
    item.committed = item.diyCost;
    item.status = 'Fait soi-même (DIY)';
    state.diyPaintDays = 6;
    showToast('Peinture passée en DIY : -3 150 € sur le budget (+6 jours sur la livraison).');
  } else {
    item.mode = 'dfy';
    item.committed = item.dfyCost;
    item.status = 'Sous-traité (DFY)';
    state.diyPaintDays = 0;
    showToast('Peinture passée en DFY : +3 150 € sur le budget (-6 jours gagnés).');
  }
  renderAll();
}

function simulatePdfUpload(docType) {
  if (state.clientTab !== 'passeport') {
    setClientTab('passeport');
  }
  const loader = document.getElementById('aiLoader');
  loader.classList.remove('hidden');

  setTimeout(() => {
    loader.classList.add('hidden');
    if (docType === 'compromis') {
      if (state.importedDocs.compromis) {
        showToast('Compromis.pdf est déjà analysé dans ce dossier.');
        return;
      }
      state.importedDocs.compromis = true;
      state.highlights.unshift({
        id: 'h_comp',
        source: 'Compromis_Signe.pdf • Extrait par IA à l\'instant',
        text: 'Clause pénale 10 % vérifiée • Dépôt de garantie 15 250 € confirmé • Mobilier déduit (6 500 €) = -500 € de frais de notaire.',
        risk: false
      });
      const notaire = state.budgetItems.find((b) => b.id === 'b_notaire');
      notaire.committed = Math.max(0, notaire.committed - 500);
      showToast('✨ Compromis analysé : -500 € de frais de notaire détectés et appliqués au budget !');
    } else if (docType === 'pv_ag') {
      if (state.importedDocs.pv_ag) {
        showToast('PV_AG_2026.pdf est déjà analysé dans ce dossier.');
        return;
      }
      state.importedDocs.pv_ag = true;
      state.highlights.unshift({
        id: 'h_pv',
        source: 'PV_AG_2026.pdf • Alerte IA détectée',
        text: '⚠️ Ravalement façade cour intérieure évoqué au PV (quote-part estimée : 4 200 €). Ligne ajoutée au Budget pour sécurisation.',
        risk: true
      });
      state.budgetItems.push({
        id: 'b_ravalement',
        label: 'Provision ravalement copro (détecté PV d\'AG)',
        status: 'Alerte IA',
        mode: 'dfy',
        fixed: true,
        estimated: 4200,
        committed: 4200
      });
      showToast('⚠️ Alerte PV d\'AG : provision ravalement (4 200 €) ajoutée au budget !');
    }
    renderAll();
  }, 950);
}

function inviteCircleMember() {
  const name = prompt('Nom de la personne à inviter dans votre cercle (ex. Parent, Associé, Architecte) :');
  if (!name || !name.trim()) return;
  state.circle.push({
    name: name.trim(),
    role: 'Proche / Conseiller invité',
    access: 'Lecture & Commentaires',
    badge: 'success'
  });
  renderCommunity();
  showToast(`Invitation envoyée par lien magique à ${name.trim()} !`);
}

// =========================================================================
// RENDERERS
// =========================================================================

function renderKpisAndAlerts() {
  const visible = getVisibleSteps();
  const totalTasks = visible.reduce((acc, s) => acc + s.checklist.length, 0);
  const doneTasks = visible.reduce((acc, s) => acc + s.checklist.filter((c) => c.done).length, 0);
  const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  document.getElementById('pillStepsCount').textContent = `${visible.length} étapes`;
  document.getElementById('pillHighlightsCount').textContent = `${state.highlights.length} highlights`;
  document.getElementById('headerBienSummary').textContent =
    `${state.passport.typeProjet === 'locatif' ? 'Locatif LMNP' : 'RP'} • ${state.passport.surface} m² • DPE ${state.passport.dpe} • ${state.passport.adresse}`;

  document.getElementById('kpiProgressVal').textContent = `${pct} %`;
  document.getElementById('kpiProgressBar').style.width = `${pct}%`;

  const keysStep = state.steps.find((s) => s.id === 'scrivener');
  const keysOffset = getStepOffset(keysStep);
  document.getElementById('kpiKeysDate').textContent = formatDateFromOffset(keysOffset);
  document.getElementById('kpiKeysDelta').textContent =
    state.bankDelayDays > 0
      ? `Décalé de +${state.bankDelayDays} j suite retard prêt`
      : `Acte authentique dans ${keysOffset} jours`;

  const totalBudget = getTotalBudget();
  const margin = state.passport.budgetMax - totalBudget;
  document.getElementById('kpiBudgetVal').textContent = formatEuro(totalBudget);
  document.getElementById('pillBudgetStatus').textContent = `${Math.round(totalBudget / 1000)} k€ / ${Math.round(state.passport.budgetMax / 1000)} k€`;
  const budgetMeta = document.getElementById('kpiBudgetMeta');
  if (margin >= 0) {
    budgetMeta.innerHTML = `<span style="color: var(--success); font-weight: 600;">Marge restante : +${formatEuro(margin)}</span>`;
  } else {
    budgetMeta.innerHTML = `<span style="color: var(--danger); font-weight: 700;">Dépassement : ${formatEuro(margin)}</span>`;
  }

  // Dynamic Critical Path Alert
  const banner = document.getElementById('dynamicAlertBanner');
  const pretStep = state.steps.find((s) => s.id === 'pret');
  const pretEta = getStepOffset(pretStep);
  const exceedsSuspensive = pretEta > pretStep.deadlineOffsetDays;

  if (exceedsSuspensive) {
    const overDays = pretEta - pretStep.deadlineOffsetDays;
    banner.className = 'alert-banner alert-danger';
    banner.innerHTML = `
      <div>
        <strong>🚨 Alerte Chemin Critique :</strong> Avec +${state.bankDelayDays} j de retard bancaire, l'offre de prêt arrive <strong>${overDays} jour(s) après la date limite du compromis (22 mai)</strong>. Un avenant de prorogation notaire est recommandé dès aujourd'hui.
      </div>
      <button class="btn btn-danger-soft btn-sm" onclick="showToast('Demande d\\'avenant pré-remplie envoyée à Claire Moreau et Maître Dupont !')">
        Demander un avenant en 1 clic
      </button>
    `;
    document.getElementById('kpiDeadlineBadge').innerHTML = `<span class="badge badge-danger">Risque dépassé (+${overDays} j)</span>`;
  } else if (margin < 0) {
    banner.className = 'alert-banner alert-warning';
    banner.innerHTML = `
      <div>
        <strong>⚠️ Alerte Budget :</strong> Le budget engagé dépasse votre plafond de <strong>${formatEuro(Math.abs(margin))}</strong>. Astuce : passez un lot travaux en DIY pour revenir sous les ${formatEuro(state.passport.budgetMax)}.
      </div>
      <button class="btn btn-secondary btn-sm" onclick="setClientTab('budget')">Optimiser le budget</button>
    `;
    document.getElementById('kpiDeadlineBadge').innerHTML = `<span class="badge badge-warning">Dans 18 jours</span>`;
  } else {
    banner.className = 'alert-banner hidden';
    document.getElementById('kpiDeadlineBadge').innerHTML = `<span class="badge badge-warning">Dans 18 jours</span>`;
  }
}

function renderTimeline() {
  const visible = getVisibleSteps();
  const phases = [...new Set(visible.map((s) => s.phase))];
  const container = document.getElementById('timelineList');

  const modeLabels = { diy: 'DIY', dwy: 'Assisté', dfy: 'Délégué' };

  container.innerHTML = phases
    .map((phase) => {
      const stepsInPhase = visible.filter((s) => s.phase === phase);
      const cardsHtml = stepsInPhase
        .map((s) => {
          const offset = getStepOffset(s);
          const isDelayed = (s.affectedByBankDelay && state.bankDelayDays > 0) || (s.affectedByPaintDiy && state.diyPaintDays > 0);
          const isRisk = s.deadlineOffsetDays && offset > s.deadlineOffsetDays;
          const dotClass = isRisk ? 'risk' : s.status;
          const dotIcon = s.status === 'done' ? '✓' : isRisk ? '!' : s.status === 'in_progress' ? '●' : '○';
          const doneCount = s.checklist.filter((c) => c.done).length;
          return `
            <div class="step-card ${state.selectedStepId === s.id ? 'selected' : ''}" onclick="selectStep('${s.id}')">
              <div class="step-dot ${dotClass}">${dotIcon}</div>
              <div class="step-body">
                <div class="step-top">
                  <span class="step-name">${s.name}</span>
                  <span class="step-date ${isDelayed ? 'delayed' : ''}">${formatDateFromOffset(offset)}</span>
                </div>
                <div class="step-meta-row">
                  <span class="badge badge-neutral">${modeLabels[s.mode]}</span>
                  <span>Checklist : ${doneCount}/${s.checklist.length}</span>
                  <span>•</span>
                  <span>👥 ${s.peersCount} à cette étape</span>
                </div>
              </div>
            </div>
          `;
        })
        .join('');

      return `
        <div class="phase-group">
          <div class="phase-header">
            <span class="phase-title">${phase}</span>
            <span style="font-size: 12px; color: var(--text-light);">${stepsInPhase.length} étape(s)</span>
          </div>
          ${cardsHtml}
        </div>
      `;
    })
    .join('');
}

function renderStepDetail() {
  const step = state.steps.find((s) => s.id === state.selectedStepId) || getVisibleSteps()[0];
  const panel = document.getElementById('stepDetailPanel');
  const offset = getStepOffset(step);

  const checklistHtml = step.checklist
    .map(
      (c, i) => `
      <label class="checklist-item ${c.done ? 'checked' : ''}">
        <input type="checkbox" ${c.done ? 'checked' : ''} onchange="toggleChecklist('${step.id}', ${i})" />
        <span>${c.text}</span>
      </label>
    `
    )
    .join('');

  let modeContentHtml = '';
  if (step.mode === 'diy') {
    modeContentHtml = `
      <div class="info-box">
        <div class="info-box-title">🧠 Les bonnes questions à vous poser (IA)</div>
        <ul class="question-list">
          ${step.questions.map((q) => `<li>${q}</li>`).join('')}
        </ul>
      </div>
      <div class="info-box" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <div>
          <div class="info-box-title">🎧 Ressource curatée à forte valeur</div>
          <div style="font-weight: 600;">${step.media.title}</div>
          <div style="font-size: 12px; color: var(--text-light);">${step.media.duration}</div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="showToast('Lecture de l\\'extrait ciblé lancée !')">▶ Lire</button>
      </div>
    `;
  } else if (step.mode === 'dwy') {
    modeContentHtml = `
      <div class="info-box">
        <div class="info-box-title">💬 Échange direct avec ${state.branding.cabinetName}</div>
        <div style="margin-bottom: 10px; max-height: 140px; overflow-y: auto;">
          ${state.messages
            .map(
              (m) => `
            <div style="background: #fff; border: 1px solid var(--border); padding: 8px 10px; border-radius: 8px; margin-bottom: 6px;">
              <div style="font-size: 11px; font-weight: 700; color: var(--brand);">${m.author} <span style="font-weight:400; color:var(--text-light);">• ${m.time}</span></div>
              <div style="font-size: 13px; margin-top: 2px;">${m.text}</div>
            </div>
          `
            )
            .join('')}
        </div>
        <div style="display:flex; gap:6px;">
          <input type="text" id="dwyMsgInput" placeholder="Poser une question à Claire sur cette étape..." style="flex:1; padding:8px 10px; border:1px solid var(--border); border-radius:8px; font-size:13px;" />
          <button class="btn btn-primary btn-sm" onclick="sendDwyMessage()">Envoyer</button>
        </div>
      </div>
    `;
  } else {
    modeContentHtml = `
      <div class="info-box" style="border: 1px solid #bfdbfe; background: var(--info-soft);">
        <div class="info-box-title" style="color: var(--info);">⚡ Sous-traiter via le réseau prioritaire de ${state.branding.cabinetName}</div>
        <div style="font-weight: 700; font-size: 14px; margin-bottom: 2px;">${step.partner.name}</div>
        <div style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 10px;">${step.partner.role} • ${step.partner.note}</div>
        <div style="background: #fff; border: 1px solid #dbeafe; border-radius: 8px; padding: 10px; font-size: 12.5px; margin-bottom: 10px;">
          <strong>Brief pré-rempli depuis votre Passeport (zéro ressaisie) :</strong><br/>
          📍 ${state.passport.adresse} • 📐 ${state.passport.surface} m² • 🏷️ DPE ${state.passport.dpe}<br/>
          💶 Budget plafond : ${formatEuro(state.passport.budgetMax)} • 📅 Cible : ${formatDateFromOffset(offset)}
        </div>
        <button class="btn btn-primary btn-sm" style="width: 100%;" onclick="sendPartnerBrief('${step.id}')">
          Envoyer la demande pré-remplie en 1 clic
        </button>
      </div>
    `;
  }

  panel.innerHTML = `
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:6px;">
        <div>
          <span class="badge badge-brand" style="margin-bottom:6px;">${step.phase}</span>
          <div style="font-size: 17px; font-weight: 700;">${step.name}</div>
        </div>
        <span class="badge badge-neutral">📅 ${formatDateFromOffset(offset)}</span>
      </div>
      <div style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 12px;">
        📊 <strong>Repère communauté :</strong> ${step.benchmark}
      </div>

      <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--text-light); letter-spacing: 0.03em;">
        Comment souhaitez-vous gérer cette étape ?
      </div>
      <div class="action-mode-grid">
        <button class="action-mode-btn ${step.mode === 'diy' ? 'active' : ''}" onclick="setStepMode('${step.id}', 'diy')">
          <span class="action-mode-title">🛠️ DIY</span>
          <span class="action-mode-sub">Faire soi-même</span>
        </button>
        <button class="action-mode-btn ${step.mode === 'dwy' ? 'active' : ''}" onclick="setStepMode('${step.id}', 'dwy')">
          <span class="action-mode-title">🤝 Assisté</span>
          <span class="action-mode-sub">Avec mon Pro</span>
        </button>
        <button class="action-mode-btn ${step.mode === 'dfy' ? 'active' : ''}" onclick="setStepMode('${step.id}', 'dfy')">
          <span class="action-mode-title">⚡ Déléguer</span>
          <span class="action-mode-sub">Partenaire DFY</span>
        </button>
      </div>

      ${modeContentHtml}

      <div style="margin-top: 16px;">
        <div style="font-size: 12.5px; font-weight: 700; margin-bottom: 8px;">✅ Checklist actionnable</div>
        ${checklistHtml}
      </div>
    </div>
  `;
}

function renderPassport() {
  // Locatif dynamic projection
  const locBox = document.getElementById('locatifBox');
  if (state.passport.typeProjet === 'locatif') {
    locBox.classList.remove('hidden');
    const estLoyer = Math.round(state.passport.surface * 19.5);
    const total = getTotalBudget();
    const rdtBrut = ((estLoyer * 12) / total * 100).toFixed(2);
    document.getElementById('locatifStats').innerHTML = `
      Loyer meublé estimé (${state.passport.surface} m²) : <strong>${formatEuro(estLoyer)} / mois</strong> •
      Rendement brut global (travaux inclus) : <strong>${rdtBrut} %</strong> •
      L'étape <em>« Choix du régime fiscal LMNP »</em> a été ajoutée à votre timeline !
    `;
  } else {
    locBox.classList.add('hidden');
  }

  // Highlights list
  document.getElementById('highlightsList').innerHTML = state.highlights
    .map(
      (h) => `
      <div class="highlight-item ${h.risk ? 'risk' : ''}">
        <div class="highlight-source">${h.source}</div>
        <div>${h.text}</div>
      </div>
    `
    )
    .join('');
}

function renderBudget() {
  const tbody = document.getElementById('budgetTableBody');
  const totalEst = state.budgetItems.reduce((s, i) => s + i.estimated, 0);
  const totalCom = getTotalBudget();

  const rows = state.budgetItems
    .map((item) => {
      const modeBadge =
        item.mode === 'diy'
          ? '<span class="badge badge-success">DIY</span>'
          : item.mode === 'dwy'
          ? '<span class="badge badge-brand">Assisté</span>'
          : '<span class="badge badge-neutral">DFY</span>';
      const actionBtn = item.toggleableDiy
        ? `<button class="btn btn-soft btn-sm" onclick="toggleBudgetDiy('${item.id}')">
            ${item.mode === 'dfy' ? 'Passer en DIY (-3 150 €)' : 'Revenir en DFY (-6 j)'}
          </button>`
        : '<span style="font-size:12px; color:var(--text-light);">—</span>';

      return `
        <tr>
          <td><strong>${item.label}</strong></td>
          <td><span class="badge ${item.status === 'Alerte IA' ? 'badge-danger' : 'badge-neutral'}">${item.status}</span></td>
          <td>${modeBadge}</td>
          <td>${formatEuro(item.estimated)}</td>
          <td><strong>${formatEuro(item.committed)}</strong></td>
          <td>${actionBtn}</td>
        </tr>
      `;
    })
    .join('');

  tbody.innerHTML =
    rows +
    `
    <tr style="background: #f8fafc; font-weight: 700;">
      <td colspan="3">TOTAL PROJET (Plafond Passeport : ${formatEuro(state.passport.budgetMax)})</td>
      <td>${formatEuro(totalEst)}</td>
      <td style="color: ${totalCom > state.passport.budgetMax ? 'var(--danger)' : 'var(--success)'}; font-size: 15px;">
        ${formatEuro(totalCom)}
      </td>
      <td></td>
    </tr>
  `;
}

function renderCommunity() {
  document.getElementById('circleList').innerHTML = state.circle
    .map(
      (c) => `
      <div style="border:1px solid var(--border); border-radius:10px; padding:12px 14px; min-width:220px; background:#f8fafc;">
        <div style="font-weight:700; font-size:14px;">${c.name}</div>
        <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:6px;">${c.role}</div>
        <span class="badge badge-${c.badge}">${c.access}</span>
      </div>
    `
    )
    .join('');

  document.getElementById('peersGrid').innerHTML = state.peers
    .map(
      (p) => `
      <div class="peer-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <strong style="font-size:14px;">${p.alias}</strong>
          <span class="badge badge-info">${p.step}</span>
        </div>
        <div style="font-size:12.5px; color:var(--text-light); margin-bottom:8px;">${p.project}</div>
        <div style="font-size:12px; font-weight:600; color:var(--brand); background:var(--brand-soft); padding:6px 8px; border-radius:6px; margin-bottom:10px;">
          ${p.stat}
        </div>
        <div style="font-size:13px; color:var(--text-muted); font-style:italic;">${p.tip}</div>
      </div>
    `
    )
    .join('');
}

function renderStudioPro() {
  document.getElementById('proClientsTable').innerHTML = state.proClients
    .map(
      (c) => `
      <tr>
        <td>
          <strong>${c.name}</strong>
          <div style="font-size:12px; color:var(--text-light);">${c.project}</div>
        </td>
        <td>${c.step}</td>
        <td style="min-width:110px;">
          <div style="font-size:12px; font-weight:600; margin-bottom:3px;">${c.progress} %</div>
          <div class="progress-track"><div class="progress-fill ${c.risk === 'danger' ? 'danger' : ''}" style="width:${c.progress}%;"></div></div>
        </td>
        <td><span class="badge badge-${c.risk}">${c.riskLabel}</span></td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="setAppMode('client'); showToast('Ouverture du cockpit de ${c.name}');">
            Ouvrir →
          </button>
        </td>
      </tr>
    `
    )
    .join('');

  document.getElementById('proPartnersList').innerHTML = state.proPartners
    .map(
      (p) => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 12px; border:1px solid var(--border); border-radius:8px;">
        <div>
          <div style="font-weight:600; font-size:13.5px;">${p.name}</div>
          <div style="font-size:12px; color:var(--text-light);">${p.role}</div>
        </div>
        <span class="badge badge-neutral">${p.briefs} briefs reçus</span>
      </div>
    `
    )
    .join('');
}

function renderAll() {
  renderKpisAndAlerts();
  renderTimeline();
  renderStepDetail();
  renderPassport();
  renderBudget();
  renderCommunity();
  renderStudioPro();
}

// Initial render
renderAll();
