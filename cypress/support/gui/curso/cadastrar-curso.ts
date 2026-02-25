const cadastrarCurso = ({
  clicarCadastrar = true,
  nomeAbreviado,
  numeroCurso,
  nomeCompleto,
}: Cypress.CadastroParams = {}) => {
  if (nomeCompleto) {
    cy.get("#id_fullname").type(nomeCompleto);
  }
  if (nomeAbreviado) {
    cy.get("#id_shortname").type(nomeAbreviado);
  }
  if (numeroCurso) {
    cy.get("#id_idnumber").type(numeroCurso);
  }

  if (clicarCadastrar) {
    cy.get("#id_saveanddisplay").click();
  }
};

Cypress.Commands.add("cadastrarCurso", cadastrarCurso);
