# Desafio Revvo – Automação com Cypress

Projeto de automação de testes end-to-end utilizando Cypress.

## Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- Node.js v22.21.1

- NPM (instalado junto com o Node)

## Instalação das dependências

execute o comando abaixo na raiz do projeto para instalar as bibliotecas:

- npm install

## Executando os testes

Para abrir o Cypress no modo GUI para executar os testes manualmente.

- npx cypress open

Executa os testes diretamente no terminal.

- npx cypress run

---

## Estrutura do Projeto

### cypress/e2e/

Contém os arquivos de teste

### cypress/support/api

Contém os comandos customizados de API

### cypress/support/enums

Contém os Enums com as variáveis estáticas

### cypress/support/gui

Contém os comandos customizados de GUI

### Observações

Dentro das pastas api e gui são separados por funcionalidades para melhor organização e escalabilidade do projeto
