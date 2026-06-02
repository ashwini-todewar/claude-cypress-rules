# Claude Rules

Before returning Cypress code:

1. Review every locator.
2. Flag brittle selectors.
3. Explain why they are brittle.
4. Suggest data-testid attributes.
5. Avoid XPath.
6. Avoid parent traversal.
7. Avoid nth-child.
8. Prefer Page Objects.
9. Reject hardcoded waits.
10. Add JSDoc warnings when stable locators are unavailable.
