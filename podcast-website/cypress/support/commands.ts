// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Add accessibility testing commands
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to check accessibility on the current page
       * @example cy.checkA11y()
       */
      checkA11y(): Chainable<Element>;

      /**
       * Custom command to test that a page loads correctly
       * @example cy.testPageLoad('/about')
       */
      testPageLoad(url: string): Chainable<Element>;
    }
  }
}

// Custom command for accessibility testing
Cypress.Commands.add('checkA11y', () => {
  cy.injectAxe();
  cy.checkA11y(null, {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa'],
    },
  });
});

// Custom command to test page loads
Cypress.Commands.add('testPageLoad', (url: string) => {
  cy.visit(url);
  cy.location('pathname').should('eq', url);
  cy.get('h1').should('be.visible');
});

export {};
