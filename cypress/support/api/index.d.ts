declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Comando customizado para realizar login pela API
       * @example
       *    loginApi("admin", "sandbox24")
       */
      loginApi(usuario: string, senha: string): Chainable<Response<any>>;
    }
  }
}

export {};
