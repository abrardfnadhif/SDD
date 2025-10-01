import React, { useState, useRef, useEffect } from 'react';

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterControlProps {
  filterType: string;
  options: FilterOption[];
  currentValue: string | null;
  onChange: (value: string | null) => void;
}

const FilterControl: React.FC<FilterControlProps> = ({
  filterType,
  options,
  currentValue,
  onChange,
}: FilterControlProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (value: string) => {
    onChange(currentValue === value ? null : value);
    setIsOpen(false);
  };

  const getDisplayLabel = () => {
    if (!currentValue) {
      return `Filter by ${filterType}`;
    }

    const selectedOption = options.find(option => option.value === currentValue);
    return selectedOption ? selectedOption.label : `Filter by ${filterType}`;
  };

  return (
    <div className="filter-control" ref={dropdownRef}>
      <button
        className={`filter-button ${currentValue ? 'active' : ''}`}
        onClick={toggleDropdown}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <span className="filter-label">{getDisplayLabel()}</span>
        <span className="filter-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 10l5 5 5-5z" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className="filter-dropdown">
          <div className="filter-options">
            {options.map(option => (
              <button
                key={option.value}
                className={`filter-option ${currentValue === option.value ? 'selected' : ''}`}
                onClick={() => handleOptionClick(option.value)}
              >
                <span className="option-label">{option.label}</span>
                {option.count !== undefined && <span className="option-count">{option.count}</span>}
              </button>
            ))}
          </div>

          {currentValue && (
            <div className="filter-actions">
              <button
                className="clear-filter"
                onClick={() => {
                  onChange(null);
                  setIsOpen(false);
                }}
              >
                Clear filter
              </button>
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        .filter-control {
          position: relative;
        }

        .filter-button {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: white;
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius-sm);
          padding: var(--spacing-sm) var(--spacing-md);
          font-size: 0.9rem;
          font-family: var(--font-family-base);
          cursor: pointer;
          min-width: 150px;
          transition: border-color var(--transition-fast);
        }

        .filter-button.active {
          border-color: var(--color-primary);
          color: var(--color-primary);
          font-weight: var(--font-weight-medium);
        }

        .filter-button:hover {
          border-color: var(--color-primary);
        }

        .filter-icon {
          display: flex;
          align-items: center;
          margin-left: var(--spacing-sm);
        }

        .filter-icon svg {
          width: 20px;
          height: 20px;
        }

        .filter-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          min-width: 200px;
          background-color: white;
          border-radius: var(--border-radius-sm);
          box-shadow: var(--shadow-md);
          margin-top: var(--spacing-xs);
          z-index: 10;
          overflow: hidden;
        }

        .filter-options {
          max-height: 250px;
          overflow-y: auto;
        }

        .filter-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          text-align: left;
          padding: var(--spacing-sm) var(--spacing-md);
          border: none;
          background: none;
          cursor: pointer;
          font-size: 0.9rem;
          transition: background-color var(--transition-fast);
        }

        .filter-option:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }

        .filter-option.selected {
          background-color: var(--color-primary-light);
          color: white;
          font-weight: var(--font-weight-medium);
        }

        .option-count {
          font-size: 0.8rem;
          background-color: rgba(0, 0, 0, 0.1);
          border-radius: 12px;
          padding: 2px 8px;
          min-width: 24px;
          text-align: center;
        }

        .filter-option.selected .option-count {
          background-color: rgba(255, 255, 255, 0.2);
        }

        .filter-actions {
          padding: var(--spacing-sm);
          border-top: 1px solid var(--color-border);
        }

        .clear-filter {
          width: 100%;
          padding: var(--spacing-sm);
          background-color: transparent;
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius-sm);
          font-size: 0.8rem;
          cursor: pointer;
          transition: background-color var(--transition-fast);
        }

        .clear-filter:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </div>
  );
};

export default FilterControl;
