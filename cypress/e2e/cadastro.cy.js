/// <reference types="cypress" />

const { faker } = require('@faker-js/faker')

describe('Funcionalidade Cadastro de usuário', () => {
  beforeEach(() => {
    cy.visit('http://lojaebac.ebaconline.art.br/')
  })

  it('Deve cadastrar novo usuário com sucesso', () => {
    cy.get('.icon-user-unfollow').click()

    const email = faker.internet.email()
    const password = 'Pwd123!'

    cy.get('#reg_email').clear().type(email)
    cy.get('#reg_password').clear().type(password)
    cy.get('#customer_login form input.button[value="Register"]').click()
    cy.get('.page-title').should('contain.text', 'Minha conta')
  })

  it('Exibe erro ao tentar registrar email já existente', () => {
    cy.get('.icon-user-unfollow').click()

    cy.get('#reg_email').clear().type('joao@branchs.com')
    cy.get('#reg_password').clear().type('Pwd123!')
    cy.get('#customer_login form input.button[value="Register"]').click()

    cy.get('.woocommerce-error').should('contain.text', 'Uma conta já está registrada com seu endereço de e-mail. Faça login.')
  })
})
