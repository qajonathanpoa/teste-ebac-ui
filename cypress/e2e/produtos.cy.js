/// <reference types="cypress" />

describe('Funcionalidade compra de Produtos', () => {
    beforeEach(() => {
        cy.visit('http://lojaebac.ebaconline.art.br/produtos/')
    })

    it('Deve validar o container de produtos não vazio e possuir tamanho', () => {
        const selector = '#content > div.products.products-grid > div'

        cy.get(selector).should('exist').then($container => {
            const children = $container.find('> div')
            expect(children.length, 'quantidade de itens no container').to.be.greaterThan(0)

            const rect = $container[0].getBoundingClientRect()
            expect(rect.width, 'largura do container').to.be.greaterThan(0)
            expect(rect.height, 'altura do container').to.be.greaterThan(0)
        })
    })

    it('Deve validar a existência e a quantidade de produtos no grid', () => {

        const seletorProdutos = '.product-block';

        cy.get(seletorProdutos)
            .should('exist')
            .and('be.visible');

        cy.get(seletorProdutos)
            .should('have.length', 9);
    });

    it('Deve validar adição de um produto ao carrinho', () => {

        cy.get('h3.name a').contains('Ajax Full-Zip Sweatshirt').click()
        cy.get('.button-variable-item-S').click()
        cy.get('.button-variable-item-Blue').click()
        cy.get('.single_add_to_cart_button')
            .should('be.visible')
            .and('contain.text', 'Comprar')
            .click()

        cy.get('.woocommerce-message')
            .should('be.visible')
            .and('contain.text', '“Ajax Full-Zip Sweatshirt” foi adicionado no seu carrinho.')
        cy.get('.woocommerce-message > .button').click()
        cy.get('.cart_item').should('have.length', 1)

    })

    it('Deve valida produto tentar adicionar produto fora de estoque', () => {
        cy.get('h3.name a').contains('Abominable Hoodie').click()

        cy.get('#product-2559').should('exist')

        cy.get('#product-2559').within(() => {
            cy.get('li.button-variable-item-S').click()
            cy.get('li.button-variable-item-Red').click()
        })

        cy.get('#product-2559 .woocommerce-variation-availability p')
            .should('be.visible')
            .and('contain.text', 'Fora')
        cy.on('window:alert', (text) => {
           
            expect(text).to.contain('Desculpe, este produto não está disponível')
        })
        cy.get('.single_add_to_cart_button').click()
        


    })
})
