const verificarCamposCurso = ({
  nomeAbreviado,
  numeroCurso,
  nomeCompleto,
}: Cypress.CadastroParams = {}) => {
  if (nomeCompleto) {
    cy.get("#id_fullname").should("contain.value", nomeCompleto);
  }
  if (nomeAbreviado) {
    cy.get("#id_shortname").should("contain.value", nomeAbreviado);
  }
  if (numeroCurso) {
    cy.get("#id_idnumber").should("contain.value", numeroCurso);
  }
};

Cypress.Commands.add("verificarCamposCurso", verificarCamposCurso);
