import {
  MensagemsValidacaoEnum,
  UrlPaginasEnum,
  UrlValidadaEnum,
} from "support/enums/enums";

describe("Casos de teste cobrindo fluxos de autenticação com login", () => {
  beforeEach("Setup inicial dos testes", () => {
    cy.visit(UrlPaginasEnum.LOGIN);
  });

  it("Ao informar credenciais válidas deve acessar o sistema com sucesso", () => {
    cy.loginGui({
      usuario: "admin",
      senha: "sandbox24",
    });
    cy.contains(MensagemsValidacaoEnum.SAUDACAO_LOGIN).should("be.visible");
    cy.url().should("not.contain", UrlPaginasEnum.LOGIN);
  });

  it("Ao tentar acessar o sistema com o campo de senha em branco não deve permitir o acesso e deve exibir mensagem de erro", () => {
    cy.loginGui({
      usuario: "admin",
    });
    cy.verificarMensagemErro(MensagemsValidacaoEnum.LOGIN_INCORRETO);
    cy.contains(MensagemsValidacaoEnum.SAUDACAO_LOGIN).should("not.exist");
    cy.url().should("contain", UrlValidadaEnum.LOGIN);
  });

  it("Ao tentar acessar o sistema com o campo de usuário em branco não deve permitir o acesso e deve exibir mensagem de erro", () => {
    cy.loginGui({
      senha: "sandbox24",
    });
    cy.verificarMensagemErro(MensagemsValidacaoEnum.LOGIN_INCORRETO);
    cy.contains(MensagemsValidacaoEnum.SAUDACAO_LOGIN).should("not.exist");
    cy.url().should("contain", UrlValidadaEnum.LOGIN);
  });
});
