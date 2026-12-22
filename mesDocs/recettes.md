
## Écrire un test E2E Cypress d'un formulaire

**Pourquoi** : vérifier de bout en bout (vrai navigateur, page assemblée) qu'un utilisateur peut remplir et envoyer un formulaire et voir la confirmation. Les tests Jest ne voient pas les bugs d'assemblage (ex. `onSuccess` jamais appelé).

**Comment**
1. `yarn add -D cypress`, créer `cypress.config.js` (`baseUrl`) et `cypress/support/e2e.js` (même vide).
2. Lancer le site (`yarn start`) puis `yarn cypress open`.
3. Dans `cypress/e2e/xxx.cy.js` : `beforeEach` avec `cy.visit("/")`, puis un `it` par scénario.
4. Cibler par ce que voit l'utilisateur : `cy.contains("span", "Libellé").parent().find("input")`.
5. Restreindre la zone avec `cy.get("form").within(...)` quand des éléments sont en double.
6. Conclure par une assertion sur le contenu : `cy.get(".modal").contains("Texte attendu")`.

**Piège** : `data-testid` identiques partout et `.first()` sont fragiles. Le texte du bouton submit est dans `value` (`<input type="submit">`), donc `cy.contains("button", ...)` ne le trouve pas.
