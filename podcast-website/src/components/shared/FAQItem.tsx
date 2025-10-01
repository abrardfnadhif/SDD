import React, { useState } from 'react';
import { FAQItem as FAQItemType } from '../../data/faq';

interface FAQItemProps {
  item: FAQItemType;
  isOpen?: boolean;
  onToggle?: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ item, isOpen: externalIsOpen, onToggle }) => {
  // Use internal state if no external control is provided
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  // Determine if the item is open based on props or internal state
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

  // Handle toggle based on whether external control is provided
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
  };

  return (
    <div className={`faq-item ${isOpen ? 'open' : ''}`}>
      <button
        className="faq-question"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${item.id}`}
      >
        <span className="question-text">{item.question}</span>
        <span className="toggle-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={isOpen ? 'M19 13H5v-2h14v2z' : 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'} />
          </svg>
        </span>
      </button>

      <div id={`faq-answer-${item.id}`} className="faq-answer" aria-hidden={!isOpen}>
        <div className="answer-content">
          {item.answer.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      <style jsx>{`
        .faq-item {
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius-md);
          margin-bottom: var(--spacing-md);
          overflow: hidden;
          transition: box-shadow var(--transition-normal);
        }

        .faq-item.open {
          box-shadow: var(--shadow-sm);
        }

        .faq-question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          text-align: left;
          padding: var(--spacing-md);
          background-color: var(--color-surface);
          border: none;
          cursor: pointer;
          font-size: 1.1rem;
          font-weight: var(--font-weight-medium);
          color: var(--color-text);
          transition: background-color var(--transition-fast);
        }

        .faq-question:hover {
          background-color: rgba(0, 0, 0, 0.02);
        }

        .question-text {
          flex: 1;
          padding-right: var(--spacing-md);
        }

        .toggle-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 24px;
          height: 24px;
          color: var(--color-primary);
          transition: transform var(--transition-fast);
        }

        .open .toggle-icon {
          transform: rotate(180deg);
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition:
            max-height var(--transition-normal),
            padding var(--transition-normal);
        }

        .faq-item.open .faq-answer {
          max-height: 1000px; /* Large enough to fit content */
        }

        .answer-content {
          padding: 0 var(--spacing-md) var(--spacing-md);
          color: var(--color-text);
          line-height: 1.6;
        }

        .answer-content p {
          margin-top: var(--spacing-md);
          margin-bottom: 0;
        }

        .answer-content p:first-child {
          margin-top: 0;
        }
      `}</style>
    </div>
  );
};

export default FAQItem;
