# Projet Playwright – Tests automatisés

## 1. Présentation du projet

Ce projet utilise **Playwright avec TypeScript** pour automatiser les tests fonctionnels d'un site web.

L'objectif est de vérifier les principaux parcours utilisateur :
- Inscription d'un utilisateur.
- Connexion d'un utilisateur.
- Accès à la page du compte utilisateur.

Le projet utilise le modèle **Page Object Model (POM)** afin de séparer les éléments de page, les actions et les scénarios de test.

## 2. Structure du projet

```text
Playwright Tags/
│
├── com/
│   ├── footer.ts
│   └── header.ts
│
├── data/
│   └── userData.json
│
├── pom/
│   ├── home_page.ts
│   ├── log_in_page.ts
│   ├── my_account_page.ts
│   ├── page_manager.ts
│   └── sign_up_page.ts
│
├── tests/
│   └── example.spec.ts
│
├── utility/
│   └── functions.ts
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── playwright.config.ts
└── package.json
```

## 3. Gestion des environnements

Le projet dispose de deux environnements :

| Environnement | Description |
|---|---|
| `env_test` | Environnement de test |
| `env_dev` | Environnement de développement |

Les deux environnements sont configurés dans GitHub Actions.

Chaque environnement possède sa propre variable `BASE_URL`, qui définit l'adresse du site à tester.

Lors d'un lancement manuel du workflow, il est possible de sélectionner l'environnement souhaité.

Lors d'un lancement automatique après un push ou une Pull Request sur `main` ou `master`, l'environnement utilisé par défaut est `env_test`.

## 4. Organisation des tests et tags

Chaque scénario possède son propre tag afin de pouvoir lancer les tests individuellement.

| Test | Tag | Objectif |
|---|---|---|
| Inscription utilisateur | `@signup` | Vérifier la création d'un compte |
| Connexion utilisateur | `@login` | Vérifier la connexion |
| Accès au compte | `@account` | Vérifier l'accès aux informations du compte |

### Exécution par tag

Pour lancer uniquement le test d'inscription :

```bash
npx playwright test --grep "@signup"
```

Pour lancer uniquement le test de connexion :

```bash
npx playwright test --grep "@login"
```

Pour lancer uniquement le test d'accès au compte :

```bash
npx playwright test --grep "@account"
```

Pour lancer tous les tests :

```bash
npx playwright test
```

## 5. État actuel des tests

Les tests ont été exécutés sur les navigateurs Chromium, Firefox et WebKit.

| Scénario | Résultat | Commentaire |
|---|---|---|
| Signup `@signup` | <badge color="success">OK</badge> | Test d'inscription exécuté avec succès |
| Login `@login` | <badge color="success">OK</badge> | Test de connexion exécuté avec succès |
| Account `@account` | <badge color="danger">KO</badge> | Blocage lié à la détection du CAPTCHA |

### Problème rencontré : CAPTCHA

Le site utilise une protection **hCaptcha** lors de certains parcours d'authentification.

Le test `@account` effectue lui-même une connexion avant de vérifier l'accès à la page du compte.

Il rencontre donc également cette protection.

La fonction `detectHCaptcha()` permet de détecter la présence du CAPTCHA et de faire échouer le test avec un message explicite :

```text
Error: TEST FAILED - Cause: hCaptcha detected
```

Une tentative d'interaction avec le bouton « Confirm it's you » a également été observée, mais le bouton est masqué et n'est donc pas interactable.

**Conclusion :** le test `@account` est actuellement bloqué par la protection CAPTCHA. Il ne s'agit pas d'un problème de sélection du tag : le workflow lance bien le scénario `@account`, mais celui-ci ne peut pas terminer son parcours d'authentification.

La résolution devra passer par un environnement de test autorisé sans CAPTCHA ou par une session authentifiée préparée légitimement.

## 6. GitHub Actions – Automatisation

Le projet utilise GitHub Actions pour exécuter les tests Playwright.

Deux modes de déclenchement sont configurés.

### Exécution automatique

Le workflow se déclenche automatiquement :
- Lors d'un `push` sur `main` ou `master`.
- Lors d'une Pull Request vers `main` ou `master`.

Dans ce cas :
- Environnement utilisé : `env_test`.
- Tests exécutés : tous les tests.

### Exécution manuelle

Le workflow peut également être lancé depuis l'onglet **Actions** de GitHub.

Il est possible de choisir :

- L'environnement : `env_test` ou `env_dev`.
- Le scénario : `@account`, `@signup`, `@login` ou `ALL`.

Pour lancer manuellement les tests :

1. Ouvrir le dépôt GitHub.
2. Aller dans l'onglet **Actions**.
3. Sélectionner le workflow `Playwright Tests`.
4. Cliquer sur `Run workflow`.
5. Choisir l'environnement.
6. Choisir le tag du test à exécuter.
7. Cliquer sur `Run workflow`.

## 7. Rapports de tests

À la fin de l'exécution, GitHub Actions génère un rapport Playwright au format HTML.

Le rapport est sauvegardé comme artefact GitHub sous le nom :

```text
playwright-report
```

Il permet de consulter :
- Les tests réussis.
- Les tests échoués.
- Les erreurs rencontrées.
- Les étapes d'exécution.
- Les informations utiles au diagnostic.

La durée de conservation de l'artefact est configurée à 30 jours.

## 8. Bilan

Le projet dispose actuellement :
- D'une architecture POM.
- De scénarios de tests indépendants.
- De tags pour sélectionner les tests.
- De deux environnements configurables.
- D'une exécution automatique et manuelle via GitHub Actions.
- D'une détection explicite du CAPTCHA.
- D'un rapport HTML récupérable depuis GitHub Actions.

**État actuel :** les scénarios Signup et Login sont OK. Le scénario Account reste KO en raison de la protection hCaptcha rencontrée pendant la connexion.
