import React from 'react';
import { FormField, Input } from '../../Form';
import { SingleSelect, MultiSelect } from '../../Select';
import { FormData } from './MultiTabForm';

interface PreferencesTabProps {
  data: FormData;
  errors: Partial<Record<keyof FormData, string>>;
  onChange: (updates: Partial<FormData>) => void;
}

const themeOptions = [
  { value: 'light', label: 'Light Theme' },
  { value: 'dark', label: 'Dark Theme' },
  { value: 'auto', label: 'Auto (System)' },
];

const languageOptions = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'ja', label: 'Japanese' },
];

const notificationOptions = [
  { value: 'email', label: 'Email Notifications' },
  { value: 'push', label: 'Push Notifications' },
  { value: 'sms', label: 'SMS Notifications' },
  { value: 'marketing', label: 'Marketing Updates' },
];

export const PreferencesTab: React.FC<PreferencesTabProps> = ({
  data,
  errors,
  onChange,
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Preferences</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">Customize your experience</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <FormField label="Theme Preference" required error={errors.theme}>
          <SingleSelect
            options={themeOptions}
            value={data.theme}
            onChange={(value) => onChange({ theme: value || 'light' })}
            placeholder="Select theme"
            error={!!errors.theme}
          />
        </FormField>

        <FormField label="Language" required error={errors.language}>
          <SingleSelect
            options={languageOptions}
            value={data.language}
            onChange={(value) => onChange({ language: value || 'en' })}
            placeholder="Select language"
            error={!!errors.language}
          />
        </FormField>
      </div>

      <FormField label="Notification Preferences">
        <MultiSelect
          options={notificationOptions}
          value={data.notifications}
          onChange={(values) => onChange({ notifications: values })}
          placeholder="Select notification types..."
        />
      </FormField>

      <FormField label="Newsletter Subscription">
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="newsletter"
            checked={data.newsletter}
            onChange={(e) => onChange({ newsletter: e.target.checked })}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <label htmlFor="newsletter" className="text-sm text-gray-700 dark:text-gray-300">
            Subscribe to our newsletter for updates and special offers
          </label>
        </div>
      </FormField>
    </div>
  );
};