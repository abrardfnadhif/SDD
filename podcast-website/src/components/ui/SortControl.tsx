import React from 'react';

interface SortOption {
  value: string;
  label: string;
}

interface SortControlProps {
  options: SortOption[];
  currentValue: string;
  onChange: (value: any) => void;
}

const SortControl: React.FC<SortControlProps> = ({
  options,
  currentValue,
  onChange,
}: SortControlProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="sort-control">
      <label htmlFor="sort-select" className="sort-label">
        Sort by:
      </label>
      <div className="select-wrapper">
        <select
          id="sort-select"
          value={currentValue}
          onChange={handleChange}
          className="sort-select"
          aria-label="Sort episodes by"
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="select-arrow">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 10l5 5 5-5z" />
          </svg>
        </div>
      </div>

      <style jsx>{`
        .sort-control {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .sort-label {
          font-size: 0.9rem;
          font-weight: var(--font-weight-medium);
          color: var(--color-text);
        }

        .select-wrapper {
          position: relative;
          display: inline-block;
        }

        .sort-select {
          appearance: none;
          background-color: white;
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius-sm);
          padding: var(--spacing-sm) var(--spacing-lg) var(--spacing-sm) var(--spacing-md);
          font-size: 0.9rem;
          font-family: var(--font-family-base);
          cursor: pointer;
          min-width: 150px;
        }

        .sort-select:focus {
          outline: 2px solid var(--color-primary);
          outline-offset: 1px;
          border-color: var(--color-primary);
        }

        .select-arrow {
          position: absolute;
          right: var(--spacing-sm);
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          color: var(--color-text-light);
        }

        .select-arrow svg {
          width: 20px;
          height: 20px;
        }
      `}</style>
    </div>
  );
};

export default SortControl;
