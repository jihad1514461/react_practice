import { useState, useEffect } from 'react';
import { StorageUtil } from '../utils';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    const item = StorageUtil.get<T>(key);
    return item ?? initialValue;
  });

  const setValue = (value: T | ((val: T) => T)) => {
    const valueToStore = value instanceof Function ? value(storedValue) : value;
    setStoredValue(valueToStore);
    StorageUtil.set(key, valueToStore);
  };

  return [storedValue, setValue] as const;
}