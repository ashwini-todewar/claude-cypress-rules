# Locator Strategy

## Preferred Order

1. data-testid
2. findByRole
3. findByLabelText
4. findByText
5. Stable data attributes

## Avoid

- XPath
- nth-child selectors
- Dynamic CSS classes
- body > div chains
- parent().parent().parent()

## AI Review Checklist

- Is the locator stable?
- Does it depend on page structure?
- Can data-testid be added?
- Can Testing Library locators be used?
