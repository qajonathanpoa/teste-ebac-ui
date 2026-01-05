/// <reference types="cypress" />

describe('Funcionalidade Login', () => {

  beforeEach(() => {
    cy.visit('http://lojaebac.ebaconline.art.br/')

  });
  it('Validar login com sucesso', () => {
    cy.get('.icon-user-unfollow').click()
    cy.get('#username').type('joao@branchs.com')
    cy.get('#password').type('pwd123')
    cy.get('.woocommerce-form > .button').click()
    cy.get('.page-title').should('have.text', 'Minha conta')
  });

  it('Validar mensagem de erro ao inserir usuário vazio', () => {
    cy.get('.icon-user-unfollow').click()
    cy.get('#username').type('{selectAll}{backspace}')
    cy.get('#password').type('pwd123')
    cy.get('.woocommerce-form > .button').click()
    cy.get('.woocommerce-error > li').should('contain', 'Erro: Nome de usuário é obrigatório.')
  });

  it('Validar mensagem de erro ao inserir usuário inválido', () => {
    cy.get('.icon-user-unfollow').click()
    cy.get('#username').type('teste@1234.com')
    cy.get('#password').type('pwd123')
    cy.get('.woocommerce-form > .button').click()
    cy.get('.woocommerce-error > li').should('contain', 'Endereço de e-mail desconhecido. Verifique novamente ou tente seu nome de usuário.')
  });

  it('Validar mensagem de erro ao inserir senha vazia', () => {
    cy.get('.icon-user-unfollow').click()
    cy.get('#username').type('joao@branchs.com')
    cy.get('#password').type('{selectAll}{backspace}')
    cy.get('.woocommerce-form > .button').click()
    cy.get('.woocommerce-error > li').should('contain', 'Erro: O campo da senha está vazio.')
  });

  it.only('Validar mensagem de erro ao inserir senha inválida', () => {
    cy.get('.icon-user-unfollow').click()
    cy.get('#username').type('joao@branchs.com')
    cy.get('#password').type('12456789')
    cy.get('.woocommerce-form > .button').click()
    cy.get('.woocommerce-error > li').should('contain', 'Erro: A senha fornecida para o e-mail joao@branchs.com está incorreta. ')
  });

  
});