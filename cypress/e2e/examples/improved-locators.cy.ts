describe('Improved Locator Examples', () => {

  it('uses data-testid', () => {
    cy.get('[data-testid="save-button"]').click()
  })

  it('uses role locator', () => {
    cy.findByRole('button', { name: /save/i }).click()
  })

  it('uses testing library testid', () => {
    cy.findByTestId('save-button').click()
  })

})