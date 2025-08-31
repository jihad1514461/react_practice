import React, { useState } from 'react';
import { useCombobox } from 'downshift';
import { ChevronDown, Check } from 'lucide-react';
import clsx from 'clsx';
import { SelectOption } from '../../../../coreModule/interfaces';

interface SingleSelectProps {
  options: SelectOption[];
  value?: string;
  onChange: (value: string | null) => void;
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  error?: boolean;
}

export const SingleSelect: React.FC<SingleSelectProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Select an option...',
  searchable = true,
  disabled = false,
  error = false,
}) => {
  const [inputItems, setInputItems] = useState(options);
  
  const selectedItem = options.find(option => option.value === value) || null;

  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    getInputProps,
    highlightedIndex,
    getItemProps,
    inputValue,
  } = useCombobox({
    items: inputItems,
    itemToString: (item) => item?.label || '',
    selectedItem,
    onSelectedItemChange: ({ selectedItem }) => {
      onChange(selectedItem?.value || null);
    },
    onInputValueChange: ({ inputValue }) => {
      if (searchable) {
        setInputItems(
          options.filter((item) =>
            item.label.toLowerCase().includes(inputValue?.toLowerCase() || '')
          )
        );
      }
    },
  });

  return (
    <div className="relative">
      <div className="relative">
        <input
          {...getInputProps({
            disabled,
            placeholder: selectedItem?.label || placeholder,
            readOnly: !searchable,
          })}
          className={clsx(
            'w-full px-3 py-2 pr-10 border rounded-lg shadow-sm transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
            'dark:bg-gray-700 dark:border-gray-600 dark:text-white',
            'placeholder:text-gray-400 dark:placeholder:text-gray-500',
            error
              ? 'border-red-300 focus:ring-red-500'
              : 'border-gray-300 dark:border-gray-600',
            disabled && 'bg-gray-100 dark:bg-gray-600 cursor-not-allowed'
          )}
        />
        <button
          {...getToggleButtonProps({ disabled })}
          className="absolute inset-y-0 right-0 flex items-center px-2"
        >
          <ChevronDown
            size={20}
            className={clsx(
              'text-gray-400 transition-transform',
              isOpen && 'transform rotate-180'
            )}
          />
        </button>
      </div>

      <ul
        {...getMenuProps()}
        className={clsx(
          'absolute z-10 mt-1 w-full bg-white dark:bg-gray-700 shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none',
          !isOpen && 'hidden'
        )}
      >
        {inputItems.map((item, index) => (
          <li
            key={item.value}
            {...getItemProps({ item, index })}
            className={clsx(
              'cursor-pointer select-none relative py-2 pl-3 pr-9 transition-colors',
              highlightedIndex === index
                ? 'bg-blue-50 dark:bg-blue-900/20'
                : 'text-gray-900 dark:text-gray-100',
              item.disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <span className={clsx('block truncate', selectedItem?.value === item.value && 'font-medium')}>
              {item.label}
            </span>
            {selectedItem?.value === item.value && (
              <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-blue-600 dark:text-blue-400">
                <Check size={16} />
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};