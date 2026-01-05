# Testes E2E - Loja EBAC (Cypress)

Resumo rápido
- Repositório contendo testes E2E com Cypress para a loja de exemplo da EBAC.

**O que tem aqui**
- Testes de login, cadastro e produtos em `cypress/e2e/`.
- Arquivos de suporte em `cypress/support/`.

Pré-requisitos
- Node.js (recomenda-se versão LTS)
- npm (ou yarn)

Instalação (uma vez)

```bash
npm install
```

Executar o Cypress (UI)

```bash
npx cypress open
```

Executar todos os testes (headless)

```bash
npx cypress run
```

Executar um spec específico (ex.: produtos)

```bash
npx cypress run --spec "cypress/e2e/produtos.cy.js"
```

Estrutura principal
- `cypress/e2e/` - specs (testes) do projeto
- `cypress/support/` - comandos customizados e configuração global
- `cypress/fixtures/` - dados estáticos para testes

Notas importantes
- O teste de `cadastro.cy.js` utiliza `@faker-js/faker` para gerar e-mails únicos. Instale as dependências antes de rodar.
- Os seletores usados nos testes foram escritos para serem simples e estáveis; ajuste-os caso a aplicação mude.
- Se a UI utiliza alerts nativos, os testes usam `cy.on('window:alert', ...)` para capturar/validar o texto.

Boas práticas sugeridas
- Evitar `.only` em commits — isso limita a execução completa dos testes.
- Para projetos maiores, separar `pages`/`selectors` e criar comandos customizados em `cypress/support/commands.js`.

Como contribuir
- Crie um branch por tarefa/bugfix, adicione testes e envie um pull request com descrição do que foi alterado.

Contato
- Informe o professor ou mantenedor do repositório quando houver dúvidas sobre seletores ou falhas intermitentes.

Licença
- Verifique com o mantenedor do curso — este repositório é para fins didáticos.
