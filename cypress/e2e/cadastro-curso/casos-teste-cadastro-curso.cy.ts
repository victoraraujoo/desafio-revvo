import {
  MensagemsValidacaoEnum,
  OpcoesCursoEnum,
  UrlPaginasEnum,
  UrlValidadaEnum,
} from "support/enums/enums";
import { faker } from "@faker-js/faker";

describe("Casos de teste cobrindo fluxos de cadastro de curso com login", () => {
  beforeEach("Setup inicial dos testes", () => {
    cy.loginApi("admin", "sandbox24");
    cy.visit(UrlPaginasEnum.CADASTRO_CURSO);
  });

  it("Adicionar um novo curso preenchendo apenas os campos obrigatórios deve cadastrar o curso com sucesso", () => {
    const nomeCursoAleatorio = faker.word.sample();
    const nomeAbreviadoAleatorio = faker.word.sample();
    cy.cadastrarCurso({
      nomeCompleto: nomeCursoAleatorio,
      nomeAbreviado: nomeAbreviadoAleatorio,
    });
    cy.contains("h1", nomeCursoAleatorio);
    cy.url().should("contain", UrlValidadaEnum.REDIRECIONAR_CURSO);
  });

  it("Adicionar um novo curso preenchendo todos os campos deve cadastrar o curso com sucesso", () => {
    const nomeCursoAleatorio = faker.word.sample();
    const nomeAbreviadoAleatorio = faker.word.sample();
    const numeroId = faker.number.int({ min: 0, max: 999999 });
    cy.cadastrarCurso({
      nomeCompleto: nomeCursoAleatorio,
      nomeAbreviado: nomeAbreviadoAleatorio,
      numeroCurso: numeroId,
    });

    cy.contains("h1", nomeCursoAleatorio);
    cy.url().should("contain", UrlValidadaEnum.REDIRECIONAR_CURSO);

    cy.abrirOpcoesCurso(OpcoesCursoEnum.CONFIGURACOES);

    cy.verificarCamposCurso({
      nomeCompleto: nomeCursoAleatorio,
      nomeAbreviado: nomeAbreviadoAleatorio,
      numeroCurso: numeroId,
    });
  });

  it("Adicionar um novo curso sem informar o campo 'Nome completo do curso' deve exibir mensagem de erro", () => {
    const nomeAbreviadoAleatorio = faker.word.sample();
    cy.cadastrarCurso({
      nomeAbreviado: nomeAbreviadoAleatorio,
    });

    cy.get("#id_error_fullname").should(
      "contain.text",
      MensagemsValidacaoEnum.ERRO_NOME_COMPLETO,
    );
    cy.url().should("not.contain", UrlValidadaEnum.REDIRECIONAR_CURSO);
  });

  it("Adicionar um novo curso sem informar o campo 'Nome breve do curso' deve exibir mensagem de erro", () => {
    const nomeCompletoAleatorio = faker.word.sample();
    cy.cadastrarCurso({
      nomeCompleto: nomeCompletoAleatorio,
    });

    cy.get("#id_error_shortname").should(
      "contain.text",
      MensagemsValidacaoEnum.ERRO_NOME_BREVE,
    );
    cy.url().should("not.contain", UrlValidadaEnum.REDIRECIONAR_CURSO);
  });
});
