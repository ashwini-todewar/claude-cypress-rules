describe('Locator Warning Example', () => {
  it('documents locator risk', () => {
    /**
     * WARNING:
     * Uses CSS class locator.
     * Consider adding data-testid.
     */
    cy.get('.btn-primary').click();
  });
});
