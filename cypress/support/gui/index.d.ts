import { OpcoesCursoEnum } from "support/enums/enums";

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Seletor customizado para encontrar um elemento pelo atributo `id`
       * @example
       *    getById("id-exemplo")
       */
      loginGui(dadosLogin: LoginParams): Chainable<JQuery>;

      /**
       * Seletor customizado para encontrar um elemento pelo atributo `id`
       * @example
       *    getById("id-exemplo")
       */
      verificarMensagemErro(mensagem: string): Chainable<void>;

      /**
       * Seletor customizado para encontrar um elemento pelo atributo `id`
       * @example
       *    getById("id-exemplo")
       */
      cadastrarCurso(dadosCadastro: CadastroParams): Chainable<void>;

      /**
       * Seletor customizado para encontrar um elemento pelo atributo `id`
       * @example
       *    getById("id-exemplo")
       */
      abrirOpcoesCurso(opcao: OpcoesCursoEnum): Chainable<void>;

      /**
       * Seletor customizado para encontrar um elemento pelo atributo `id`
       * @example
       *    getById("id-exemplo")
       */
      verificarCamposCurso(
        dadosCadastro: Omit<CadastroParams, "clicarCadastrar">,
      ): Chainable<void>;
    }
    interface LoginParams {
      usuario?: string;
      senha?: string;
      clicarAcessar?: boolean;
    }

    interface CadastroParams {
      nomeCompleto?: string;
      nomeAbreviado?: string;
      numeroCurso?: any;
      clicarCadastrar?: boolean;
    }
  }
}

export {};
