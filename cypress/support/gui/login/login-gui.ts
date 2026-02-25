const loginGui = ({
  senha,
  usuario,
  clicarAcessar = true,
}: Cypress.LoginParams = {}) => {
  if (usuario) {
    cy.get("#username").type(usuario);
  }
  if (senha) {
    cy.get("#password").type(senha);
  }
  if (clicarAcessar) {
    cy.get("#loginbtn").click();
  }
};

Cypress.Commands.add("loginGui", loginGui);
