import { OpcoesCursoEnum } from "support/enums/enums";

const abrirOpcoesCurso = (opcao: OpcoesCursoEnum) => {
  if (opcao) {
    cy.get(`[data-key='${opcao}']`).click();
  }
};

Cypress.Commands.add("abrirOpcoesCurso", abrirOpcoesCurso);
