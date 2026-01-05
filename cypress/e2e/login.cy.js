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

  it('Validar mensagem de erro ao inserir login inválido', () => {
    cy.get('.icon-user-unfollow').click()
    cy.get('#username').type('{selectAll}{backspace}')
    cy.get('#password').type('pwd123')
    cy.get('.woocommerce-form > .button').click()
    cy.get('.woocommerce-error > li').should('contain', 'Erro: Nome de usuário é obrigatório.')
  });
  it('Validar mensagem de erro ao inserir senha inválida', () => {
    cy.get('.icon-user-unfollow').click()
    cy.get('#username').type('joao@branchs.com')
    cy.get('#password').type('{selectAll}{backspace}')
    cy.get('.woocommerce-form > .button').click()
    cy.get('.woocommerce-error > li').should('contain', 'Erro: O campo da senha está vazio.')
  });

  
});