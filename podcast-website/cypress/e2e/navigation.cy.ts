describe('Navigation Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should navigate to all main pages', () => {
    // Check landing page
    cy.get('h1').should('be.visible');

    // Navigate to Episodes page
    cy.get('.nav-link').contains('Episodes').click();
    cy.location('pathname').should('eq', '/episodes');
    cy.get('h1').should('contain', 'Episodes');

    // Navigate to About page
    cy.get('.nav-link').contains('About').click();
    cy.location('pathname').should('eq', '/about');
    cy.get('h1').should('contain', 'About');

    // Navigate to FAQ page
    cy.get('.nav-link').contains('FAQ').click();
    cy.location('pathname').should('eq', '/faq');
    cy.get('h1').should('contain', 'FAQ');

    // Navigate back to home
    cy.get('.logo').click();
    cy.location('pathname').should('eq', '/');
  });

  it('should navigate to episode detail page', () => {
    // Navigate to Episodes page
    cy.get('.nav-link').contains('Episodes').click();
    
    // Click on the first episode card - using the correct selector
    // The episode card has a link inside it that we need to click
    cy.get('.episode-card .episode-title a').first().click();
    
    // Check we're on an episode detail page
    cy.location('pathname').should('include', '/episodes/');
    cy.get('h1').should('be.visible');
    cy.get('.audio-player').should('be.visible');
  });
});
