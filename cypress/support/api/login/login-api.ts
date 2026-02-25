const loginApi = (usuario: string, senha: string) => {
  return cy.request("GET", "/login/index.php").then((response) => {
    const html = response.body as string;

    const tokenMatch = html.match(/name="logintoken" value="([^"]+)"/);

    const logintoken = tokenMatch[1];

    return cy.request({
      method: "POST",
      url: "/login/index.php",
      form: true,
      body: {
        username: usuario,
        password: senha,
        logintoken,
      },
      followRedirect: false,
      failOnStatusCode: false,
    });
  });
};

Cypress.Commands.add("loginApi", loginApi);
