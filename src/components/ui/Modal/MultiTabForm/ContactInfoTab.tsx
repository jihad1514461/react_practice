import React from 'react';
import { FormField, Input } from '../../Form';
import { SingleSelect } from '../../Select';
import { FormData } from './MultiTabForm';

interface ContactInfoTabProps {
  data: FormData;
  errors: Partial<Record<keyof FormData, string>>;
  onChange: (updates: Partial<FormData>) => void;
}

const countryOptions = [
  { value: 'us', label: 'United States' },
  { value: 'ca', label: 'Canada' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'au', label: 'Australia' },
];

export const ContactInfoTab: React.FC<ContactInfoTabProps> = ({
  data,
  errors,
  onChange,
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Contact Information</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">How can we reach you?</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <FormField label="Email Address" required error={errors.email}>
          <Input
            type="email"
            value={data.email}
            onChange={(e) => onChange({ email: e.target.value })}
            placeholder="Enter your email"
            error={!!errors.email}
          />
        </FormField>

        <FormField label="Phone Number" required error={errors.phone}>
          <Input
            type="tel"
            value={data.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
            placeholder="Enter your phone number"
            error={!!errors.phone}
          />
        </FormField>
      </div>

      <FormField label="Address" required error={errors.address}>
        <Input
          value={data.address}
          onChange={(e) => onChange({ address: e.target.value })}
          placeholder="Enter your street address"
          error={!!errors.address}
        />
      </FormField>

      <div className="grid md:grid-cols-2 gap-4">
        <FormField label="City" required error={errors.city}>
          <Input
            value={data.city}
            onChange={(e) => onChange({ city: e.target.value })}
            placeholder="Enter your city"
            error={!!errors.city}
          />
        </FormField>

        <FormField label="Country" required error={errors.country}>
          <SingleSelect
            options={countryOptions}
            value={data.country}
            onChange={(value) => onChange({ country: value || '' })}
            placeholder="Select your country"
            error={!!errors.country}
          />
        </FormField>
      </div>
    </div>
  );
};