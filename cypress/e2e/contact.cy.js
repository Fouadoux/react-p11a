describe("Formulaire de contact", () => {
  beforeEach(() => {
    // Avant chaque test : ouvrir la page d'accueil
    cy.visit("/");
  });

  it("affiche la modale de succès après un envoi valide", () => {
    // Nom et Prénom : exemple complet (le libellé est un <span>, l'input est dans le même parent)
    cy.contains("span", "Nom").parent().find("input").type("Dupont");
    cy.contains("span", "Prénom").parent().find("input").type("Marie");

    // Select du formulaire : on se limite à <form> (la page a un autre Select pour filtrer les événements)
    cy.get("form").within(() => {
      cy.get("[data-testid='collapse-button-testid']").click();
      cy.contains("li", "Personel").click();
    });

    cy.contains("span", "Email").parent().find("input").type("Dupont@exemple.com");
    cy.contains("span","Message").parent().find("textarea").type("Message !");

    cy.get("form").within(() => {
      cy.get("input[type='submit']").click();
    });

    cy.get(".modal").contains("Message envoyé !");
  });
});
