# Assertion Rules

## Avoid

cy.wait(5000)

## Prefer

- should('be.visible')
- should('contain.text')
- should('exist')

## AI Validation

Flag:
- Fixed waits
- Weak assertions
- Missing assertions
