import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import FAQItem from '../components/shared/FAQItem';
import faqItems from '../data/faq';
import podcast from '../data/podcast';

const FAQPage = () => {
  // Group FAQ items by category
  const faqByCategory = faqItems.reduce(
    (acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, typeof faqItems>
  );

  // Sort categories alphabetically
  const categories = Object.keys(faqByCategory).sort();

  // Sort items within each category by order
  Object.keys(faqByCategory).forEach(category => {
    faqByCategory[category].sort((a, b) => a.order - b.order);
  });

  // Track open FAQ items
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <Layout
      activePage="faq"
      podcast={podcast}
      title="Frequently Asked Questions"
      description="Find answers to common questions about our podcast."
    >
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Frequently Asked Questions</h1>
          <p className="page-description">
            {`Find answers to common questions about ${podcast.title}. If you don't see your question
            here, feel free to contact us.`}
          </p>
        </div>

        <div className="faq-container">
          <div className="faq-sidebar">
            <div className="category-nav">
              <h2 className="nav-title">Categories</h2>
              <ul className="category-list">
                {categories.map(category => (
                  <li key={category} className="category-item">
                    <a
                      href={`#category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                      className="category-link"
                    >
                      {category}
                      <span className="item-count">{faqByCategory[category].length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-info">
              <h2 className="contact-title">Still have questions?</h2>
              <p className="contact-text">
                {`If you couldn't find the answer to your question, feel free to reach out to us
                directly.`}
              </p>
              <a
                href={`mailto:${podcast.socialLinks.email?.replace('mailto:', '') || 'hello@example.com'}`}
                className="contact-button"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="faq-content">
            {categories.map(category => (
              <div
                key={category}
                className="faq-category"
                id={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <h2 className="category-title">{category}</h2>
                <div className="faq-items">
                  {faqByCategory[category].map(item => (
                    <FAQItem
                      key={item.id}
                      item={item}
                      isOpen={!!openItems[item.id]}
                      onToggle={() => toggleItem(item.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .page-header {
          text-align: center;
          margin-bottom: var(--spacing-xl);
        }

        .page-title {
          font-size: 2.5rem;
          margin-bottom: var(--spacing-md);
          color: var(--color-text);
        }

        .page-description {
          font-size: 1.1rem;
          color: var(--color-text-light);
          max-width: 800px;
          margin: 0 auto;
        }

        .faq-container {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: var(--spacing-xl);
          margin-bottom: var(--spacing-xxl);
        }

        .faq-sidebar {
          position: sticky;
          top: calc(var(--header-height) + var(--spacing-md));
          height: fit-content;
        }

        .category-nav {
          background-color: var(--color-surface);
          border-radius: var(--border-radius-md);
          padding: var(--spacing-md);
          margin-bottom: var(--spacing-lg);
          box-shadow: var(--shadow-sm);
        }

        .nav-title {
          font-size: 1.2rem;
          margin-bottom: var(--spacing-md);
          padding-bottom: var(--spacing-sm);
          border-bottom: 1px solid var(--color-border);
        }

        .category-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .category-item {
          margin-bottom: var(--spacing-xs);
        }

        .category-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--border-radius-sm);
          color: var(--color-text);
          text-decoration: none;
          transition: background-color var(--transition-fast);
        }

        .category-link:hover {
          background-color: rgba(0, 0, 0, 0.05);
          text-decoration: none;
        }

        .item-count {
          background-color: var(--color-primary-light);
          color: white;
          font-size: 0.8rem;
          padding: 2px 8px;
          border-radius: 12px;
          min-width: 24px;
          text-align: center;
        }

        .contact-info {
          background-color: var(--color-surface);
          border-radius: var(--border-radius-md);
          padding: var(--spacing-md);
          box-shadow: var(--shadow-sm);
        }

        .contact-title {
          font-size: 1.2rem;
          margin-bottom: var(--spacing-md);
        }

        .contact-text {
          margin-bottom: var(--spacing-md);
          font-size: 0.9rem;
        }

        .contact-button {
          display: inline-block;
          background-color: var(--color-primary);
          color: white;
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--border-radius-sm);
          text-decoration: none;
          font-weight: var(--font-weight-medium);
          transition: background-color var(--transition-fast);
        }

        .contact-button:hover {
          background-color: var(--color-primary-dark);
          text-decoration: none;
        }

        .faq-category {
          margin-bottom: var(--spacing-xl);
          scroll-margin-top: var(--header-height);
        }

        .category-title {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-md);
          padding-bottom: var(--spacing-sm);
          border-bottom: 1px solid var(--color-border);
        }

        .faq-items {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        @media (max-width: 992px) {
          .faq-container {
            grid-template-columns: 1fr;
          }

          .faq-sidebar {
            position: static;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: var(--spacing-md);
          }
        }

        @media (max-width: 768px) {
          .page-title {
            font-size: 2rem;
          }

          .faq-sidebar {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </Layout>
  );
};

export default FAQPage;
