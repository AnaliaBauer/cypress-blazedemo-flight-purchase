describe('Compra de vuelo en Blaze Demo', () => {
  
    beforeEach(() => {

      Cypress.on('uncaught:exception', (err, runnable) => {
        return false
        });

        cy.fixture('pasajero').as('pasajero')
        cy.fixture('ruta').as('ruta')
        
        cy.visit('/')
    
      })

    it('Compra exitosa', () => {
    cy.get('@ruta').then((ruta) => {
    cy.get('select[name="fromPort"]').select(ruta.origen)
    cy.get('select[name="toPort"]').select(ruta.destino)
    })

    cy.get('input[type="submit"]').click()
    cy.contains('Choose This Flight').first().click()

    cy.get('@pasajero').then((pasajero) => {
    cy.get('#inputName').type(pasajero.name)
    cy.get('#address').type(pasajero.address)
    cy.get('#city').type(pasajero.city)
    cy.get('#state').type(pasajero.state)
    cy.get('#zipCode').type(pasajero.zipCode)
    cy.get('#cardType').select(pasajero.cardType)
    cy.get('#creditCardNumber').type(pasajero.creditCardNumber)
    cy.get('#creditCardMonth').clear().type(pasajero.month)
    cy.get('#creditCardYear').clear().type(pasajero.year)
    cy.get('#nameOnCard').type(pasajero.nameOnCard)
    })

    cy.get('input.btn.btn-primary[type="submit"]').click()

    cy.get('h1').should('contain.text', 'Thank you for your purchase')
    cy.contains('td', 'Id').next().should('not.be.empty')
    
  })
})