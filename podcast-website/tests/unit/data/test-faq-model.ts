import faqItems, { FAQItem } from '../../../src/data/faq';

describe('FAQ Data Model', () => {
  test('faqItems array should not be empty', () => {
    expect(faqItems.length).greaterThan(0);
  });

  test('each FAQ item should have required fields', () => {
    faqItems.forEach(item => {
      expect(item).property('id');
      expect(item).property('question');
      expect(item).property('answer');
      expect(item).property('category');
      expect(item).property('order');
    });
  });

  test('FAQ IDs should be unique', () => {
    const ids = faqItems.map(item => item.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).equal(faqItems.length);
  });

  test('FAQ questions should not be empty', () => {
    faqItems.forEach(item => {
      expect(item.question.length).greaterThan(0);
    });
  });

  test('FAQ answers should not be empty', () => {
    faqItems.forEach(item => {
      expect(item.answer.length).greaterThan(0);
    });
  });

  test('FAQ categories should not be empty', () => {
    faqItems.forEach(item => {
      expect(item.category.length).greaterThan(0);
    });
  });

  test('FAQ order should be a positive number', () => {
    faqItems.forEach(item => {
      expect(item.order).greaterThan(0);
    });
  });

  test('FAQ items should be grouped by categories', () => {
    const categories = [...new Set(faqItems.map(item => item.category))];
    expect(categories.length).greaterThan(0);

    // Check that each category has at least one item
    categories.forEach(category => {
      const itemsInCategory = faqItems.filter(item => item.category === category);
      expect(itemsInCategory.length).greaterThan(0);
    });
  });

  test('FAQ items within a category should have unique order numbers', () => {
    const categories = [...new Set(faqItems.map(item => item.category))];

    categories.forEach(category => {
      const itemsInCategory = faqItems.filter(item => item.category === category);
      const orders = itemsInCategory.map(item => item.order);
      const uniqueOrders = new Set(orders);
      expect(uniqueOrders.size).equal(itemsInCategory.length);
    });
  });

  test('FAQ items should have questions ending with a question mark', () => {
    faqItems.forEach(item => {
      expect(item.question.endsWith('?')).equal(true);
    });
  });
});
