const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Adresse du site lancé avec `yarn start` : permet d'écrire cy.visit("/")
    baseUrl: "http://localhost:3000",
  },
});
