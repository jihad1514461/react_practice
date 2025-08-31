import React, { useState } from 'react';
import { useMultipleSelection, useCombobox } from 'downshift';
import { ChevronDown, X, Check } from 'lucide-react';
import clsx from 'clsx';
import { SelectOption } from '../../../../coreModule/interfaces';

interface MultiSelectProps {
  options: SelectOption[];
  value: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  error?: boolean;
}

export const MultiSelect: React.FC<MultiSelectProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Select options...',
  searchable = true,
  disabled = false,
  error = false,
}) => {
  const [inputItems, setInputItems] = useState(options);
  const selectedItems = options.filter(option => value.includes(option.value));

  const {
    getSelectedItemProps,
    getDropdownProps,
    removeSelectedItem,
  } = useMultipleSelection({
    selectedItems,
    onStateChange({ selectedItems: newSelectedItems, type }) {
      switch (type) {
        case useMultipleSelection.stateChangeTypes.SelectedItemKeyDownBackspace:
        case useMultipleSelection.stateChangeTypes.SelectedItemKeyDownDelete:
        case useMultipleSelection.stateChangeTypes.DropdownKeyDownBackspace:
        case useMultipleSelection.stateChangeTypes.FunctionRemoveSelectedItem:
          onChange(newSelectedItems?.map(item => item.value) || []);
          break;
        default:
          break;
      }
    },
  });

  const {
    isOpen,
    getToggleButtonProps,
    getMenuProps,
    getInputProps,
    highlightedIndex,
    getItemProps,
  } = useCombobox({
    items: inputItems,
    itemToString: (item) => item?.label || '',
    defaultHighlightedIndex: 0,
    selectedItem: null,
    stateReducer: (state, actionAndChanges) => {
      const { changes, type } = actionAndChanges;
      switch (type) {
        case useCombobox.stateChangeTypes.InputKeyDownEnter:
        case useCombobox.stateChangeTypes.ItemClick:
          return {
            ...changes,
            isOpen: true,
            highlightedIndex: 0,
          };
        default:
          return changes;
      }
    },
    onStateChange({ inputValue, type, selectedItem: newSelectedItem }) {
      switch (type) {
        case useCombobox.stateChangeTypes.InputKeyDownEnter:
        case useCombobox.stateChangeTypes.ItemClick:
        case useCombobox.stateChangeTypes.InputBlur:
          if (newSelectedItem) {
            const newValues = value.includes(newSelectedItem.value)
              ? value.filter(v => v !== newSelectedItem.value)
              : [...value, newSelectedItem.value];
            onChange(newValues);
          }
          break;
        case useCombobox.stateChangeTypes.InputChange:
          if (searchable) {
            setInputItems(
              options.filter((item) =>
                item.label.toLowerCase().includes(inputValue?.toLowerCase() || '')
              )
            );
          }
          break;
        default:
          break;
      }
    },
  });

  return (
    <div className="relative">
      <div
        className={clsx(
          'min-h-[2.5rem] w-full px-3 py-1 border rounded-lg shadow-sm transition-colors',
          'focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent',
          'dark:bg-gray-700 dark:border-gray-600',
          error
            ? 'border-red-300 focus-within:ring-red-500'
            : 'border-gray-300 dark:border-gray-600',
          disabled && 'bg-gray-100 dark:bg-gray-600 cursor-not-allowed'
        )}
      >
        <div className="flex flex-wrap gap-1">
          {selectedItems.map((selectedItemForRender, index) => (
            <span
              key={`selected-item-${index}`}
              {...getSelectedItemProps({
                selectedItem: selectedItemForRender,
                index,
              })}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200"
            >
              {selectedItemForRender.label}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeSelectedItem(selectedItemForRender);
                }}
                className="ml-1 hover:text-blue-600 dark:hover:text-blue-300"
              >
                <X size={12} />
              </button>
            </span>
          ))}
          <div className="flex-1 min-w-[120px]">
            <input
              {...getInputProps(
                getDropdownProps({
                  preventKeyAction: isOpen,
                  disabled,
                  placeholder: selectedItems.length === 0 ? placeholder : '',
                })
              )}
              className="w-full border-none outline-none bg-transparent text-sm dark:text-white"
            />
          </div>
        </div>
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
        {inputItems.map((item, index) => {
          const isSelected = value.includes(item.value);
          return (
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
              <span className={clsx('block truncate', isSelected && 'font-medium')}>
                {item.label}
              </span>
              {isSelected && (
                <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-blue-600 dark:text-blue-400">
                  <Check size={16} />
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};