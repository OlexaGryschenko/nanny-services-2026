import { useState, useRef, useCallback } from 'react';
import { useClickOutside } from '@/hooks/useClickOutside';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { FILTER_OPTIONS } from '@/utils/filterNannies';
import css from './Filters.module.css';
import { FiChevronDown } from 'react-icons/fi';

export const Filters = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const close = useCallback(() => setIsOpen(false), []);

  useClickOutside(dropdownRef, close, isOpen);
  useEscapeKey(close, isOpen);

  const selectedOption =
    FILTER_OPTIONS.find((option) => option.value === value) ||
    FILTER_OPTIONS[0];

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    close();
  };

  return (
    <div className={css.wrapper}>
      <span className={css.label} id="filters-label">
        Filters
      </span>

      <div className={css.dropdown} ref={dropdownRef}>
        <button
          type="button"
          className={css.trigger}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby="filters-label"
        >
          <span>{selectedOption.label}</span>
          <FiChevronDown
            size={20}
            className={`${css.chevron} ${isOpen ? css.chevronOpen : ''}`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <ul className={css.menu} role="listbox" aria-labelledby="filters-label">
            {FILTER_OPTIONS.map((option) => {
              const isSelected = option.value === value;
              return (
                <li key={option.value} role="none" aria-selected={isSelected}>
                  <button
                    type="button"
                    role="option"
                    className={`${css.option} ${isSelected ? css.optionActive : ''}`}
                    onClick={() => handleSelect(option.value)}
                  >
                    {option.label}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};
