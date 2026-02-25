const verificarMensagemErro = (mensagem: string) => {
  cy.get("[role='alert']").contains(mensagem).should("exist").and("be.visible");
};

Cypress.Commands.add("verificarMensagemErro", verificarMensagemErro);
