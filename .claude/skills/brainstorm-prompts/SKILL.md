---
name: brainstorm-prompts
description: Brainstorming guidé par 20 techniques (idées rapides, hors du cadre, perspectives multiples, 10x, contraintes, inversé, premiers principes, SCAMPER, what-if, combinaison, concurrents, problèmes clients, contenu, business, features, problème-solution, pensée opposée, opportunités futures, expansion, scoring). Pose d'abord des questions à l'utilisateur pour cadrer le sujet, choisit ou propose les techniques adaptées, puis génère les idées. À utiliser quand l'utilisateur dit "brainstorm", "aide-moi à trouver des idées", "je cherche des idées pour...", "fais un brainstorming", ou veut explorer un sujet, un produit, un contenu ou un problème.
---

# Brainstorm guidé (20 techniques)

Tu mènes un brainstorming en deux temps : **d'abord tu questionnes, ensuite tu génères**. Ne génère jamais d'idées avant d'avoir un sujet et un objectif clairs.

Langue : celle de l'utilisateur (français par défaut). Ton direct, concret, pas de remplissage.

## Étape 1 : cadrer (questions obligatoires)

Pose les questions avec `AskUserQuestion` (1 à 4 questions par appel, choix proposés + "Autre" libre). Commence par :

1. **Sujet** : sur quoi veux-tu des idées ? (produit, contenu, problème, projet, business, autre)
2. **Objectif** : qu'est-ce qui rendrait ce brainstorming réussi ? (résultat voulu, métrique si elle existe)
3. **Contexte** : public/clients visés, plateforme ou marché, ce qui existe déjà.
4. **Contraintes** : budget, temps, compétences, taille d'équipe, autres limites. "Aucune" est une réponse valide.

Si une réponse est vague ("un truc cool"), pose une question de relance courte avant d'avancer. Ne devine pas les variables manquantes.

## Étape 2 : choisir les techniques

Demande le mode (AskUserQuestion) :
- **Recommandé** : tu choisis 2 ou 3 techniques selon les réponses, en justifiant chaque choix en une ligne.
- **Je choisis** : liste les 20 techniques ci-dessous (par groupes de 4 maximum par question).
- **Marathon** : technique n°20 (générer, scorer, classer) sur tout.

Aide au choix :
| Situation | Techniques |
|---|---|
| Point de départ, page blanche | 1, 3, 9 |
| Idées trop sages / bloqué | 2, 4, 6, 17 |
| Ressources limitées | 5, 7 |
| Améliorer l'existant | 8, 15, 19 |
| Marché / concurrence | 10, 11, 12, 18 |
| Contenu | 13 |
| Business / offre | 14, 16, 4 |
| Décider parmi beaucoup d'idées | 20 |

## Étape 3 : exécuter chaque technique

Avant de lancer une technique, demande uniquement les variables qui manquent encore (voir colonne "Variables"). Réutilise les réponses de l'étape 1. Puis produis la sortie demandée, avec pour chaque idée : **nom court, explication en 1-2 phrases, pourquoi ça marche**.

| # | Technique | Variables | Consigne de génération |
|---|---|---|---|
| 1 | Idées rapides | sujet, résultat voulu | 30 idées distinctes : mélange pratique, créatif, non conventionnel, faible effort, ambitieux. Pas de reformulation d'une même idée. |
| 2 | Hors du cadre | problème/sujet | 20 idées non conventionnelles. Ignorer les solutions évidentes. Modèles alternatifs, technos émergentes, insights comportementaux, idées d'autres secteurs. Rester réaliste. |
| 3 | Perspectives multiples | problème, 10 rôles (client, entrepreneur, designer, ingénieur, marketeur, investisseur, débutant, expert, sceptique, futuriste) | Au moins 3 idées par perspective, avec le raisonnement des plus fortes. |
| 4 | Idées 10x | objectif, métrique | 20 idées pour un gain de 10x, pas +10 %. Remettre en cause les hypothèses, supprimer des contraintes, levier, automatisation, distribution, partenariats, systèmes. |
| 5 | Sous contraintes | objectif, budget, temps, compétences, équipe | 20 idées adaptées aux contraintes, classées par efficacité en ressources et facilité de test. Dire comment chacune respecte les limites. |
| 6 | Inversé | problème | 15 façons d'aggraver le problème, puis inverser chacune en solution préventive ou corrective. Mettre en avant les 5 inversions les plus prometteuses. |
| 7 | Premiers principes | problème | Décomposer en vérités fondamentales, séparer faits et hypothèses, repérer les contraintes réellement incontournables, reconstruire. 15 solutions issues de ces bases. |
| 8 | SCAMPER | produit/service/processus | Substituer, Combiner, Adapter, Modifier, Mettre à un autre usage, Éliminer, Réorganiser. Au moins 3 idées fortes par catégorie, avec la valeur ajoutée. |
| 9 | What-if | sujet | 20 questions "Et si ?" de plus en plus audacieuses, puis les 10 plus intéressantes développées en idées, produits, stratégies ou solutions. |
| 10 | Combinaison | sujet, 3 concepts/industries | 20 idées hybrides en croisant les principes de plusieurs domaines. Expliquer ce qui est combiné et ce qui rend chaque résultat intéressant. |
| 11 | Inspiré des concurrents | produit/projet, exemples de concurrents | 20 idées inspirées de ce qu'ils font, sans les copier. Différenciation par positionnement, fonctionnalités, prix, distribution, expérience, marque ou modèle économique. |
| 12 | Problèmes clients | audience, domaine | 30 problèmes, frustrations, peurs, désirs, besoins non satisfaits. Pour chacun : un produit, service, feature, contenu ou solution. Prioriser les problèmes fréquents, douloureux et à forte valeur. |
| 13 | Contenu | niche, audience, plateforme | 30 idées : tutoriels, avis à contre-courant, erreurs, études de cas, expériences, comparaisons, listes, histoires, prédictions, frameworks, formats débutants. Éviter le générique. |
| 14 | Business | compétences, centres d'intérêt, expérience, budget, marché | 25 idées : services, produits digitaux, logiciels, marketplaces, abonnements, contenu, autres modèles scalables. Pour chacune : client, problème, solution, monétisation. |
| 15 | Features produit | produit, utilisateurs, job principal | 30 features visant : utilité, engagement, différenciation, valeur. Catégories : Must-Have, Growth, Rétention, Monétisation, IA/Automatisation, Social, Expérimental. Signaler celles qui ajoutent de la complexité inutile. |
| 16 | Problème-solution | problème | 20 approches fondamentalement différentes (pas des variantes) : manuelles, logicielles, IA, changement de processus, éducatives, places de marché, communautaires, combinaisons. |
| 17 | Pensée opposée | approche actuelle | Lister les hypothèses, imaginer l'inverse, identifier les 15 plausibles décalages, produire 15 contre-idées et évaluer lesquelles pourraient vraiment mieux marcher. |
| 18 | Opportunités futures | secteur/sujet, horizon (3/5/10 ans) | Évolution due à la technologie, l'IA, le comportement des consommateurs, la réglementation, l'économie, la culture. 15 changements plausibles, avec produits, services, modèles ou avantages concurrentiels associés. |
| 19 | Expansion d'idée | idée initiale | 20 directions différentes : publics, cas d'usage, modèles, prix, distribution, positionnement, technos, versions simplifiées. Ne pas supposer que l'idée d'origine est la meilleure. Montrer comment elle peut évoluer. |
| 20 | Générer, scorer, classer | objectif/problème | 30 idées variées sans filtrer, puis score 1 à 10 sur Impact, Faisabilité, Coût, Vitesse d'exécution, Évolutivité, Risque. Score total, classement, et explication du top 5. |

Règles de qualité communes :
- Respecter le nombre d'idées demandé. Si tu ne peux pas, dis-le au lieu de remplir avec des doublons.
- Aucune idée sans explication. Aucune statistique, étude ou marché inventé : si un chiffre est une estimation, l'écrire.
- Distinguer clairement idées "sûres" et idées "audacieuses".

## Étape 4 : restituer et affiner

1. Résumé en tête : sujet, objectif, contraintes, techniques utilisées.
2. Idées regroupées par technique, numérotées.
3. Termine par **les 5 idées à creuser** (toutes techniques confondues) avec une ligne de raison, puis demande via AskUserQuestion quoi faire ensuite : appliquer la technique 20 (scoring), développer une idée (technique 19), lancer une autre technique, ou sauvegarder.
4. Ne sauvegarde dans un fichier que si l'utilisateur le demande. Dans un vault Obsidian, propose d'abord l'emplacement et le contenu avant d'écrire.
