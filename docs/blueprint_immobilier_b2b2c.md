# Blueprint Immobilier B2B2C — MakeItHappen

> [!IMPORTANT]
> **Le pivot stratégique B2B2C** : Au lieu de courir après des particuliers qui n'achètent un bien que tous les 7 à 10 ans, **vos clients payants sont les professionnels de l'immobilier**. Ils créent leurs parcours sur la plateforme, passent l'abonnement dans leurs charges, et embarquent tous leurs clients. Vous obtenez ainsi un **effet de levier massif** : acquisition quasi gratuite des particuliers, parcours crédibles dès le jour 1, et accumulation rapide de données réelles.

---

## 1. La Mécanique d'Effet de Levier (Le Flywheel B2B2C)

```mermaid
flowchart TD
    A["1. Le Pro s'abonne (passe en charges) et crée ses parcours types"] --> B["2. Il invite ses clients dans un cockpit co-brandé"]
    B --> C["3. Le Client avance (Timeline, Passeport Projet, Budget)"]
    C --> D["4. Étapes hors périmètre du Pro -> Choix DIY / Assistant / Partenaire"]
    D --> E["5. Données réelles agrégées (délais banques, travaux, coûts)"]
    E --> F["6. La plateforme devient plus intelligente et attire de nouveaux Pros et Particuliers"]
    F --> A
```

### Pourquoi l'immobilier est la verticale parfaite
- **Enjeu financier majeur** (200 k€ à 1 M€+) : réduire le risque d'erreur, d'oubli ou de dérive budgétaire justifie immédiatement le prix.
- **Parcours long et multi-acteurs** (4 à 18 mois) : acheteur, conjoint, banque, courtier, notaire, diagnostiqueur, architecte, artisans, mairie… la continuité de l'information y est aujourd'hui catastrophique.
- **Forte délégation naturelle (DIY / DWY / DFY)** : personne ne fait tout soi-même en immobilier, mais chacun choisit *où* il garde la main (ex. faire la déco soi-même, se faire assister sur le financement, déléguer la rénovation).

---

## 2. Les 3 Espaces de l'Application (Web Responsive)

### A. Le « Studio Pro » (Pour le professionnel abonné)
**Cibles prioritaires** : Chasseurs immobiliers, sociétés d'investissement locatif clé en main, architectes d'intérieur / maîtres d'œuvre, CGP immobilier, courtiers nouvelle génération, agences indépendantes premium.

- **Constructeur de parcours (Templates)** : créer des modèles réutilisables (ex. *Achat résidence principale*, *Investissement locatif LMNP avec travaux*, *Rénovation énergétique*) avec étapes, checklists, bonnes questions, vidéos/podcasts maison et règles conditionnelles (*« Si bien en copropriété → afficher l'étape analyse des PV d'AG »*).
- **Cockpit Multi-Clients** : vue consolidée de tous les dossiers en cours avec alertes de blocage (*« Dossier Martin : offre de prêt en retard de 8 jours par rapport à la date butoir du compromis »*).
- **Co-branding** : logo et couleurs du pro sur le portail client, avec mention discrète *« Propulsé par MakeItHappen »* (moteur de viralité auprès des autres pros impliqués dans le dossier).
- **Annuaire de partenaires privés** : le pro peut brancher son propre réseau (courtier, artisan, comptable) sur les boutons **Sous-traiter / Se faire aider** de ses parcours — ou s'appuyer sur la marketplace de la plateforme si besoin.

### B. Le « Cockpit Projet » (Pour le client particulier / investisseur)
- **Passeport Projet Immobilier** : fiche vivante et structurée qui centralise une seule fois toutes les données clés (identité des acquéreurs, budget max, apport, adresse du bien, surface, DPE, date de compromis, conditions suspensives, outils utilisés).
- **Timeline Dynamique & Chemin Critique** : jalons interdépendants (ex. un décalage de signature du compromis décale automatiquement les délais de rétractation, d'obtention de prêt et de démarrage travaux).
- **Module Budget Complet** : prix d'achat, frais de notaire, garantie bancaire, honoraires, enveloppe travaux poste par poste, imprévus (10 %). Comparaison *Prévisionnel vs Devis reçus vs Payé*.
- **Choix par étape (DIY / DWY / DFY)** :
  - *DIY* : checklist + bonnes questions + extraits vidéo/podcast + outils recommandés.
  - *DWY* : messagerie contextuelle avec son Pro ou son Cercle d'accompagnement (conjoint, associé, proche expérimenté).
  - *DFY* : demande de devis pré-remplie en 1 clic grâce au Passeport Projet.
- **Communauté & Benchmarks** : voir d'autres acheteurs/rénovateurs à la même étape (opt-in), consulter des projets terminés anonymisés (vrais délais, vrais coûts au m²) et capitaliser ses retours.

### C. L'Espace « Partenaire / Prestataire » (Léger en V1)
- Réception d'un **brief ultra-propre** issu du Passeport Projet (plans, surface, DPE, budget cible, calendrier souhaité).
- Possibilité de déposer un devis ou valider un jalon sans compte lourd (lien magique), qui remonte automatiquement en **highlight** dans la timeline du client et du pro.

---

## 3. Exemple Concret de Continuité de la Donnée

Voici comment le **Passeport Projet** et les **Highlights** éliminent les ressaisies sur un projet d'achat + rénovation :

| Étape | Donnée saisie ou remontée | Réutilisation automatique plus loin | Action / Tech |
| :--- | :--- | :--- | :--- |
| **1. Cadrage** | Budget 380 k€, achat à 2, Lyon, résidence principale | Calcule automatiquement les frais de notaire (~7,5 %), calibre la capacité travaux et filtre les aides locales | IA pose les 5 bonnes questions de cadrage |
| **2. Recherche & Visite** | Bien trouvé : 78 m², DPE F, année 1972, copropriété | Active automatiquement les étapes *Audit énergétique*, *MaPrimeRénov'* et *Vérification PV d'AG* | Parsing IA de l'annonce / fiche bien |
| **3. Compromis** | Date de signature + date limite condition suspensive de prêt | Recalcule tout le rétroplanning et alerte le pro + le client à J-15 de l'échéance bancaire | Upload PDF du compromis → extraction IA des dates clés (Highlight) |
| **4. Financement** | Offre de prêt reçue (taux, mensualité, déblocage travaux) | Met à jour le module Budget et débloque la phase *Lancement travaux* | Connecteur e-mail/PDF → remontée du montant validé |
| **5. Travaux** | Choix **DFY** pour électricité/plomberie, **DIY** pour peinture | Génère le brief artisan avec surface (78 m²), adresse, DPE et date de disponibilité des clés | Comparaison du devis au prix réel au m² constaté par la communauté |

---

## 4. Stratégie Marketing & Offre Commerciale (Conquérir les Pros)

### Le message qui fait vendre
> [!TIP]
> **Ne vendez pas un outil de gestion de tâches.** Les pros de l'immobilier détestent « un logiciel de plus ».
> Vendez-leur **3 résultats business mesurables** :
> 1. **Signer plus de mandats** : *« Offrez à vos clients une expérience digne d'une banque privée avec leur cockpit projet clé en main. »*
> 2. **Diviser par 2 le temps passé en suivi** : fini les 50 WhatsApp et e-mails *« On en est où ? »* — le client voit tout en temps réel et sait quoi faire.
> 3. **Sécuriser les dossiers (zéro vente cassée)** : alertes sur les délais critiques et parcours balisé de A à Z.

### Modèle de Pricing (Adapté aux charges d'entreprise)
| Offre | Cible | Prix indicatif (HT) | Contenu clé |
| :--- | :--- | :--- | :--- |
| **Pro Solo** | Chasseur indépendant, architecte solo, coach immo | **59 € – 79 € / mois** | Jusqu'à 10 clients actifs, 3 templates de parcours, Passeport Projet, co-branding, module budget, IA adaptative. |
| **Cabinet / Agence** | Équipe de 2 à 15 pros, cabinet CGP, clé en main locatif | **199 € – 349 € / mois** | Multi-collaborateurs, clients illimités (ou par paliers), annuaire partenaires privés, connecteurs outils (Drive, CRM, signature), analytics délais. |
| **Revenus Plateforme (Phase 2–3)** | Écosystème DFY / DWY & B2C | **Commission / Affiliation** | Apport d'affaires qualifié sur les étapes hors périmètre du pro (assurance emprunteur, courtier, énergie, artisans, comptable LMNP) avec **partage de commission optionnel** pour le pro + Pass Projet B2C (79 € one-shot) pour particuliers autonomes. |

### Plan d'attaque pour les 30 premiers Pros (Go-To-Market)
1. **Hyper-ciblage initial** : démarrez sur **1 seul métier** parmi les plus mûrs digitalement et qui accompagnent de bout en bout. Les 2 meilleurs candidats :
   - **Les sociétés d'investissement locatif clé en main / chasseurs immobiliers** (processus très répétitif, clients exigeants souvent à distance, forte valeur du suivi).
   - **Les architectes d'intérieur / maîtres d'œuvre** (suivi budget + planning + artisans = douleur quotidienne maximale).
2. **Offre « Pro Fondateur » (Concierge)** : proposez à 10–15 pros de **digitaliser gratuitement leur parcours actuel** dans MakeItHappen en 1 semaine, en échange d'un tarif bloqué à vie (-50 %) et de leur feedback avec leurs 5 prochains clients.
3. **Effet cheval de Troie** : chaque dossier géré sur la plateforme expose 3 à 6 autres pros (notaire, courtier, artisan, agent) via le partage de lien et les briefs pré-remplis → acquisition organique de la prochaine vague de pros.

---

## 5. Plan de Construction Technique (Web Responsive + Équipe d'Agents)

Pour bâtir vite et proprement avec une équipe d'agents IA, il faut une **stack standard, fortement typée et modulaire** (où les agents produisent un code fiable avec peu de friction) :

### Stack recommandée
- **Frontend & Backend Web Responsive** : **Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui** (excellent rendu desktop pour les budgets/timelines complexes, et responsive propre sur mobile pour les visites/chantiers).
- **Base de données, Auth & Stockage** : **Supabase (PostgreSQL + Auth + Storage + Row Level Security)** — idéal pour gérer proprement le **multi-tenant** (*Un Pro voit ses clients, un Client voit son projet et son cercle, les données anonymisées alimentent les benchmarks*).
- **Moteur IA & Parsing** : API LLM structurée (JSON schema) pour :
  1. Adapter une timeline selon le Passeport Projet ;
  2. Extraire automatiquement les *highlights* (dates, montants, diagnostics) depuis un PDF (compromis, DPE, devis) ;
  3. Générer les « bonnes questions » contextuelles par étape.
- **Intégrations (Phase 2)** : adresse e-mail dédiée par projet (`projet-xyz@inbound.makeithappen.fr`) pour transférer un devis ou un mail de banque et le transformer automatiquement en *highlight* dans la timeline (beaucoup plus simple et universel que 20 intégrations API dès le jour 1 !).

### Découpage en 4 Sprints pour le MVP
| Sprint | Livrable concret | Valeur testable immédiatement |
| :--- | :--- | :--- |
| **Sprint 1 : Socle & Passeport Projet** | Auth multi-rôles (Pro / Client), modèle de données du Passeport Projet immobilier, moteur de timeline dynamique avec dépendances de dates. | Créer un projet immo et voir le planning se recalculer automatiquement quand une date bouge. |
| **Sprint 2 : Studio Pro & Portail Client** | Éditeur de templates de parcours pour le Pro, règles conditionnelles simples, invitation client par lien, espace co-brandé, mode DIY / DWY / DFY par étape. | Un vrai pro peut créer son parcours et inviter un vrai client dessus. |
| **Sprint 3 : Budget, Documents & IA** | Module Budget relié aux étapes, upload de PDF (devis, DPE, compromis) avec extraction IA des highlights, assistant « Bonnes questions », invitation du cercle d'accompagnement. | La promesse *continuité de l'information* et *réduction du risque* prend vie. |
| **Sprint 4 : Communauté & Effet Réseau** | Micro-retours post-étape (délais/coûts réels), affichage des benchmarks communautaires, vue *« À la même étape que vous »* (opt-in), annuaire partenaires avec brief pré-rempli. | L'intelligence collective et la monétisation écosystème s'activent. |
