---
name: app-security-audit
description: Revue de sécurité d'une application web (Supabase, routes API, Stripe) avec classement par gravité et correction des problèmes les plus graves. Vérifie les règles RLS de chaque table, les routes API sans vérification d'utilisateur, les clés secrètes exposées côté navigateur, la validation des entrées côté serveur, la signature des webhooks Stripe et les données personnelles. À utiliser quand l'utilisateur dit "fais une revue de sécurité", "audit de sécurité de l'app", "vérifie mes RLS", "mes clés sont-elles exposées", ou avant une mise en production.
---

# Audit de sécurité d'application (Supabase + API + Stripe)

Audit en deux phases : **constater avec preuves**, puis **corriger les plus graves**. Réponds dans la langue de l'utilisateur.

## Règles de sécurité de l'audit lui-même
- Ne jamais afficher, copier ni écrire la valeur d'un secret trouvé (clé, token, mot de passe). Donner seulement le fichier, la ligne et le type de secret, et recommander de le révoquer.
- Ne pas modifier une base ou un service distant (migrations Supabase, Stripe, variables d'environnement hébergées) sans accord explicite de l'utilisateur. Écrire les correctifs en fichiers locaux (migrations SQL, code) et dire comment les appliquer.
- Ne rien affirmer sans preuve : chaque problème cite un fichier:ligne, une requête SQL ou une sortie d'outil. Si tu n'as pas pu vérifier un point (pas d'accès à la base, pas de code serveur), le marquer **Non vérifié** plutôt que "OK".

## Phase 0 : cadrer
Repérer la stack (framework, dossier des routes API, dossier `supabase/migrations`, config Stripe, fichiers `.env*`). Si un point est ambigu (plusieurs apps, pas de migrations versionnées), poser une question courte. Chercher d'abord l'accès à la base : MCP Supabase si disponible, sinon les migrations SQL du repo.

## Phase 1 : les 6 contrôles

1. **RLS par table.** Lister toutes les tables des schémas exposés (au minimum `public`). Pour chacune : RLS activée ? policies présentes pour SELECT/INSERT/UPDATE/DELETE ? Signaler : table sans RLS, policy `using (true)` ou `with check (true)`, policy ouverte au rôle `anon` sur des données privées, policy sans filtre sur `auth.uid()`, UPDATE sans `with check`, vues ou fonctions `security definer` contournant la RLS, buckets Storage publics ou sans policy. Si le MCP Supabase est disponible, utiliser aussi ses vérifications de sécurité (advisors).
2. **Routes API sans vérification d'utilisateur.** Lister chaque route/handler/server action/edge function. Pour chacune : l'utilisateur est-il authentifié côté serveur (session/JWT vérifié, pas un id envoyé par le client) ? Vérifie-t-on que la ressource lui appartient (IDOR) ? Routes d'admin protégées par un rôle ? Utilisation de la clé `service_role` dans une route qui accepte des entrées non fiables ?
3. **Secrets exposés côté navigateur.** Chercher dans le code et la config : variables préfixées pour le client (`NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`, etc.) qui contiennent une clé secrète (`service_role`, clé secrète Stripe `sk_`, tokens d'API, secrets de webhook), secrets dans le code source, dans l'historique git (`git log -S`), dans les bundles ou fichiers de build, `.env` commité ou non ignoré. La clé `anon` Supabase et la clé publique Stripe `pk_` sont publiques par conception : ne pas les signaler, sauf si la RLS est faible.
4. **Validation des entrées côté serveur.** Chaque entrée (body, query, params, headers, uploads) est-elle validée par un schéma serveur (type, longueur, format, valeurs autorisées) ? Chercher : SQL construit par concaténation, `eval`/commandes shell avec entrée utilisateur, redirections ouvertes, upload sans contrôle de type/taille, mass assignment (objet client écrit tel quel en base), validation seulement côté client.
5. **Webhook Stripe signé.** L'endpoint lit-il le corps brut et appelle-t-il la vérification de signature (`constructEvent` avec le secret de webhook et l'en-tête `Stripe-Signature`) avant tout traitement ? Rejette-t-il en 400 en cas d'échec ? Traitement idempotent (id d'événement déjà traité) ? Le statut d'abonnement/paiement est-il décidé à partir de l'événement vérifié, jamais d'un paramètre client ?
6. **Données personnelles.** Quelles données personnelles sont stockées (email, nom, adresse, téléphone, paiement, etc.) ? Lisibles par d'autres utilisateurs ou par `anon` ? Présentes dans les logs, messages d'erreur, URLs, analytics ? Retournées en excès par les API (`select *`) ? Politique de suppression/export possible ? Aucun numéro de carte stocké localement (doit rester chez Stripe).

## Phase 2 : classer par gravité
Pour chaque problème : **ID, gravité, où (fichier:ligne ou table), preuve, impact concret, correctif proposé**.
- **Critique** : accès ou modification de données d'autres utilisateurs sans authentification, secret serveur exposé au navigateur, webhook de paiement non signé, RLS absente sur table sensible.
- **Élevé** : IDOR, route d'écriture sans contrôle de rôle, injection plausible, données personnelles lisibles par `anon`.
- **Moyen** : validation incomplète, policies trop larges mais non exploitables directement, absence d'idempotence, logs avec données personnelles.
- **Faible / Info** : durcissements, bonnes pratiques manquantes.

Présente d'abord un tableau récapitulatif trié (gravité décroissante) et le compte par gravité, puis le détail. Liste séparément les points **Non vérifiés** et ce qu'il faudrait pour les vérifier.

## Phase 3 : corriger les plus graves
1. Annonce la liste exacte des problèmes **Critique** et **Élevé** que tu vas corriger et la nature de chaque changement.
2. Corrige dans le dépôt, un problème à la fois : migration SQL pour RLS/policies (fichier nouveau, jamais d'édition d'une migration déjà appliquée), vérification d'utilisateur et de propriété dans les routes, schéma de validation serveur, vérification de signature Stripe, déplacement d'un secret vers une variable serveur.
3. Un secret exposé ne se « corrige » pas par le code seul : demande à l'utilisateur de le **révoquer et le régénérer**, et indique où le configurer.
4. Vérifie chaque correctif (tests existants, lint/typecheck, requête de contrôle, ou test manuel décrit). Dis ce qui a été vérifié et ce qui ne l'a pas été.
5. N'applique pas les migrations sur une base distante ni ne déploie sans accord explicite.

## Restitution finale
- Verdict en une phrase (exposé ou non, et pourquoi).
- Tableau final : problème, gravité, statut (corrigé / à appliquer par toi / non corrigé), preuve de vérification.
- Actions manuelles restantes (révocation de clés, application des migrations, déploiement).
- Les problèmes Moyen/Faible non corrigés, listés sans être traités sauf demande.
