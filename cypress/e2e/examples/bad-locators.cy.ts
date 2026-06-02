describe('Bad Locator Examples', () => {
  it('shows anti-patterns', () => {
    cy.get('body > div > div > button').click();
    cy.get('.css-123abc').click();
  });
});
