describe('Accessibility Tests', () => {
  const pages = ['/', '/episodes', '/about', '/faq'];

  pages.forEach(page => {
    it(`should pass accessibility tests for ${page} page`, () => {
      cy.visit(page);
      cy.injectAxe();
      cy.checkA11y();
    });
  });
});
