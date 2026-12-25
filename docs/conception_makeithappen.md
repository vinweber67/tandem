# Conception Produit & Marketing — MakeItHappen

> [!IMPORTANT]
> **L'idée maîtresse** : Construire le **« Waze des grands projets »**. Une plateforme qui transforme un projet complexe (plein d'inconnues, de délais flous et d'outils dispersés) en un itinéraire vivant, alimenté par l'IA et calibré en temps réel par l'expérience de ceux qui viennent de parcourir la même route.

---

## 1. Positionnement & Proposition de Valeur

Aujourd'hui, quelqu'un qui lance un projet (rénover une maison, créer une entreprise, s'expatrier, organiser un mariage, changer de carrière) fait face à **4 frictions majeures** :
1. **La paralysie du départ** : ne pas savoir dans quel ordre agir ni quelles questions se poser.
2. **L'illusion des délais et des budgets** : les articles de blog sont génériques et déconnectés de la réalité du terrain.
3. **La fragmentation** : ses infos sont éparpillées entre Notion, Excel, WhatsApp, des vidéos YouTube et des devis par e-mail — il ressaisit les mêmes données partout.
4. **La solitude face aux blocages** : au moment de faire un choix difficile, il ne sait pas s'il doit le faire lui-même, se faire accompagner ou déléguer.

### La promesse différenciante
| Approche classique | Approche **MakeItHappen** |
| :--- | :--- |
| Checklist statique (Notion, Trello) | **Timeline dynamique** qui recalcule dates et étapes selon votre avancement réel |
| Contenu générique et daté | **Base de connaissance vivante** enrichie par les parcours réels de la communauté |
| Outil isolé | **Continuité de la donnée** : une info saisie à l'étape 1 nourrit tout le parcours |
| « Débrouillez-vous » | **Arbitrage à chaque étape** : *Faire soi-même (DIY)*, *Être assisté (DWY)* ou *Déléguer (DFY)* |

---

## 2. Architecture Fonctionnelle (Les 5 Piliers Produit)

Pour éviter l'effet « usine à gaz », toutes vos fonctionnalités s'organisent autour de **5 piliers cohérents**.

```mermaid
flowchart LR
    A["Passeport Projet (Données & Outils)"] --> B["GPS Dynamique (Timeline, Checklists, Budget)"]
    B --> C["Mode d'action par étape (DIY / Assistant / Prestataire)"]
    C --> D["Communauté & Cercle (Pairs à la même étape, Exemples)"]
    D --> E["Moteur IA & Data (Délais réels, Recos, Highlights)"]
    E --> B
```

### Pilier 1 : Le GPS Dynamique (Suivi, Délais & Budget)
- **Timeline adaptative** : découpage en phases, jalons et checklists actionnables. Si une étape prend 2 semaines de retard ou si une caractéristique du projet change, tout le planning aval est recalculé automatiquement.
- **Météo des délais réels** : au lieu d'estimations théoriques, affichage de fourchettes issues de la communauté (*« En moyenne 6 semaines pour ce type de dossier dans votre région, 80 % des membres mettent entre 4 et 9 semaines »*).
- **Module Budget intégré** :
  - Budget prévisionnel vs engagé vs dépensé, relié directement aux étapes.
  - Comparaison avec les coûts réels constatés sur des projets similaires.
  - Impact immédiat du choix **DIY vs DFY** sur le budget global et le calendrier (*« Déléguer cette étape coûte ~800 € mais vous fait gagner 3 semaines »*).

### Pilier 2 : Le « Passeport Projet » (Continuité de l'Information)
C'est l'un de vos atouts techniques et UX les plus forts.
- **Graphe de données projet (Single Source of Truth)** : chaque information renseignée (adresse, surface, statut juridique, budget max, contraintes, date cible) est stockée de manière structurée et réutilisée partout :
  - Pré-remplissage de documents, briefs prestataires et demandes de devis.
  - Filtrage automatique des étapes inutiles (*ex. si pas de travaux structurels, l'étape permis de construire disparaît*).
- **Écosystème d'outils & Remontée de Highlights** :
  - L'utilisateur déclare les outils qu'il utilise déjà (ex. Google Drive, Notion, Shine, Pennylane, Trello, Figma, etc.).
  - **Propositions adaptées** : l'app recommande des templates, tutoriels ou automatisations compatibles avec *ses* outils (et suggère des outils pertinents pour les étapes suivantes).
  - **Remontée des highlights** : synchronisation des événements clés depuis ces outils vers la timeline centrale (ex. un devis signé ou une facture payée remonte automatiquement dans le suivi budget et valide la sous-tâche correspondante).

### Pilier 3 : Le Sélecteur d'Action à Chaque Étape (DIY / DWY / DFY)
Sur chaque étape de la timeline, l'utilisateur choisit son niveau d'autonomie :
1. **Faire soi-même (DIY — *Do It Yourself*)** :
   - **Les bonnes questions à se poser** avant d'agir (mini-diagnostic guidé pour éviter les erreurs classiques).
   - **Contenus curatés à haute valeur** : extraits précis de podcasts et vidéos (chapitrés au bon timecode), checklists vérifiées, outils recommandés.
2. **Se faire aider (DWY — *Do With You*)** :
   - **Cercle d'accompagnement** : inviter son conjoint, son associé, un proche expérimenté ou un mentor à voir tout ou partie du parcours, commenter et co-valider des étapes.
   - **Assistant / Coach à la demande** : réserver une session courte (30–60 min) ou un suivi asynchrone avec un expert vérifié sur *cette* étape précise.
3. **Sous-traiter (DFY — *Do For You*)** :
   - Mise en relation avec une entreprise ou un prestataire qualifié.
   - **Brief pré-rempli automatiquement** grâce au Passeport Projet (zéro ressaisie, devis plus rapides et plus précis).

### Pilier 4 : L'Intelligence Collective & La Communauté
- **« À la même étape que vous »** : voir (de façon opt-in) les membres actuellement bloqués ou en cours sur la même étape, pour échanger retours d'expérience et entraide en temps réel.
- **Bibliothèque de parcours inspirants** : consulter des exemples anonymisés ou publics de projets terminés (timeline réelle, budget réel, outils utilisés, erreurs commises, prestataires notés).
- **Capitalisation automatique** : chaque étape terminée pose 2–3 micro-questions rapides (*« Durée réelle ? Coût réel ? Le conseil que vous auriez aimé avoir avant ? »*). Ces micro-retours enrichissent immédiatement le modèle pour les suivants.

### Pilier 5 : Où intervient la Tech & l'IA ?
La technologie ne doit pas être un gadget, mais le moteur invisible de 5 fonctions précises :

| Domaine Tech | Rôle concret dans l'application |
| :--- | :--- |
| **IA Générative & Agentique** | Adapter dynamiquement le parcours à la création et à chaque imprévu ; poser les bonnes questions socratiques avant une décision critique ; résumer un podcast/une vidéo en checklist actionnable. |
| **Moteur de Graphe & Dépendances** | Gérer les dépendances entre étapes (chemin critique, tâches parallélisables) et recalculer les dates réalistes façon ordonnancement intelligent. |
| **Data & Statistiques Communautaires** | Agréger les données anonymisées (délais réels, budgets réels, taux de blocage par étape) pour rendre les prévisions de plus en plus fiables à mesure que la base grandit. |
| **Intégrations & Connecteurs (API / Webhooks / Parsing)** | Connecter les outils tiers (ou transférer un e-mail/PDF vers une adresse dédiée du projet) pour extraire automatiquement les *highlights* (montants, dates, statuts) et les remonter dans la timeline. |
| **Matching & Recommandation** | Recommander le bon outil selon la stack existante, le bon pair au même stade, ou le bon prestataire selon le budget, la localisation et le contexte du Passeport Projet. |

---

## 3. Stratégie Marketing & Conquête de Marché

> [!WARNING]
> **Le piège n°1 à éviter : lancer « une app pour tous les projets ».**
> Une promesse trop large dilue votre message marketing, coûte très cher en acquisition et détruit l'effet communauté (si vous avez 1 000 utilisateurs sur 50 types de projets différents, personne n'est « à la même étape » que personne).

### Étape 1 : Choisir une « Verticale Tête de Pont » (Beachhead Market)
Concevez le **moteur générique** dès le départ, mais **lancez et communiquez sur 1 seule verticale** à la fois. Les meilleures verticales répondent à 4 critères : *enjeu financier élevé, parcours long (3–18 mois), forte anxiété/complexité, et forte appétence pour déléguer certaines étapes*.

**Exemples de verticales idéales pour démarrer :**
1. **Achat immobilier & Rénovation énergétique / Travaux** : budget élevé, délais imprévisibles, artisans (DFY), architectes/courtiers (DWY), énorme communauté, données réutilisables (adresse, DPE, plans, devis).
2. **Création d'entreprise / Lancement de SaaS ou commerce** : cible digitale, forte adoption d'outils (banque pro, compta, juridique), nombreux podcasts/vidéos, prestataires clairs (expert-comptable, avocat, designer).
3. **Expatriation / Changement de vie** : administratif complexe, délais réels cruciaux, entraide communautaire massive.

*Une fois leader sur la verticale n°1, vous ouvrez la n°2, puis une marketplace de parcours créés par la communauté.*

### Étape 2 : Modèle Économique (Monétisation Multi-Revenus)
L'avantage de votre modèle **DIY / DWY / DFY** est qu'il aligne naturellement la monétisation sur la valeur créée :

1. **Freemium / Abonnement (B2C — DIY)** :
   - *Gratuit* : 1 projet actif, timeline de base, checklists, accès lecture à la communauté.
   - *Pro (ex. 9 € – 19 €/mois ou Pass Projet à 49 € – 99 € one-shot)* : recalcul IA illimité, module budget avancé, connecteurs d'outils & highlights, cercle d'accompagnement élargi, comparaison avec les benchmarks réels.
   > [!TIP]
   > Pour les projets ponctuels (achat immobilier, mariage), un **« Pass Projet » (paiement unique ou pack 6 mois)** convertit souvent beaucoup mieux qu'un abonnement mensuel qui crée de la friction.
2. **Commission & Apport d'affaires (DFY — Marketplace)** :
   - Commission ou frais de mise en relation qualifiée auprès des entreprises/prestataires (d'autant plus rentable que le brief est déjà qualifié via le Passeport Projet).
   - Affiliation sur les outils recommandés (banques pro, assurances, logiciels, courtiers).
3. **Coaching / Assistants (DWY)** :
   - Commission (15–20 %) sur les sessions réservées avec des mentors ou assistants vérifiés.
4. **B2B2C (Levier de croissance à moyen terme)** :
   - Partenariats avec des acteurs qui veulent accompagner leurs clients de A à Z (banques, assureurs, réseaux d'incubateurs, courtiers) en offrant l'accès à l'app.

### Étape 3 : Moteurs d'Acquisition & Effet de Réseau (Growth Loops)
Comment acquérir des utilisateurs sans brûler tout son budget en publicité ?

- **Boucle 1 — SEO Programmatique par la Data** : publier des pages publiques ultra-utiles issues de vos données agrégées (*« Combien de temps prend vraiment [Étape X] en 2027 ? »*, *« Budget réel constaté pour [Projet Y] »*) avec un CTA direct : *« Générer ma timeline personnalisée »*.
- **Boucle 2 — Viralité du Cercle d'Accompagnement** : chaque utilisateur qui invite son conjoint, son associé, un ami ou son prestataire dans son espace expose organiquement l'outil à 2 à 5 nouvelles personnes.
- **Boucle 3 — Partenariats Créateurs (Podcasts & YouTube)** : au lieu de simplement curater des vidéos/podcasts, invitez des créateurs de la verticale à publier leur **« Parcours Officiel »** sur votre app. Ils font la promotion auprès de leur audience et monétisent leur expertise via le modèle DWY ou des templates premium.
- **Boucle 4 — « Build in Public » / Partage de progression** : permettre de partager une carte visuelle de son avancement (*« Étape 4/12 validée ! »*) sur LinkedIn, Instagram ou WhatsApp.

---

## 4. Feuille de Route Produit (Du MVP à la Plateforme)

Pour lancer vite et valider l'appétence marché avant de tout coder :

| Phase | Objectif | Périmètre fonctionnel clé |
| :--- | :--- | :--- |
| **Phase 1 : MVP (0–3 mois)** | Prouver la valeur du **GPS + Passeport Projet** sur **1 verticale** | Onboarding IA qui génère la timeline + checklists ; Passeport Projet (réutilisation des données) ; Module Budget simple ; Contenus curatés (vidéos/podcasts + bonnes questions) ; Partage avec le cercle proche. |
| **Phase 2 : Communauté & Connecteurs (3–6 mois)** | Activer **l'effet de réseau** et la **donnée réelle** | « Qui est à la même étape » ; Exemples de parcours réels ; Micro-retours post-étape pour calibrer les délais/budgets ; Premiers connecteurs outils + remontée de highlights (ex. transfert d'e-mail/PDF intelligent par IA). |
| **Phase 3 : Écosystème DWY / DFY (6–12 mois)** | Activer la **monétisation forte** et **élargir les verticales** | Boutons « Se faire aider » (assistants/mentors) et « Sous-traiter » (devis pré-remplis) ; Recommandation d'outils adaptée à la stack ; Ouverture à une 2e puis 3e verticale ; Création de parcours par des créateurs. |

---

## 5. Choix Structurants à Trancher Ensemble

Pour passer de cette vision aux spécifications détaillées (parcours utilisateurs, maquettes, stack technique, business plan), voici les 3 décisions prioritaires :

1. **La verticale de lancement** : avez-vous déjà un type de projet en tête (immobilier/travaux, création d'entreprise, projets perso/vie, autre) ou souhaitez-vous qu'on compare 3 verticales sur leur potentiel marché ?
2. **Le format d'entrée** : priorité **Web-first responsive** (plus rapide à lancer, idéal pour le SEO et les documents/budgets) ou **Mobile-first** (notifications, suivi terrain, photos/highlights rapides) ?
3. **Votre rôle & vos ressources** : lancez-vous seul en mode *lean* / no-code / dev assisté par IA, ou avec une équipe technique et marketing ?
