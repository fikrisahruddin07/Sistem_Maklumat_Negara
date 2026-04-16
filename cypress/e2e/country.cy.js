describe('Sistem Maklumat Negara', () => {

  it('Paparan tajuk', () => {
    cy.visit('http://127.0.0.1:5500/index.html');
    cy.contains('Sistem Maklumat Negara');
  });

  it('Data negara dipaparkan', () => {
    cy.visit('http://127.0.0.1:5500/index.html');

    cy.get('.card', { timeout: 15000 })
      .should('have.length.greaterThan', 0);
  });

  it('Search negara berfungsi', () => {
    cy.visit('http://127.0.0.1:5500/index.html');

    cy.get('.card', { timeout: 15000 })
      .should('exist');

    cy.get('#search').type('malaysia');

    cy.contains('Malaysia', { timeout: 10000 });
  });

});