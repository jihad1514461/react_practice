import React from 'react';
import { FormField, Input } from '../../Form';
import { SingleSelect } from '../../Select';
import { FormData } from './MultiTabForm';

interface PersonalInfoTabProps {
  data: FormData;
  errors: Partial<Record<keyof FormData, string>>;
  onChange: (updates: Partial<FormData>) => void;
}

const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

export const PersonalInfoTab: React.FC<PersonalInfoTabProps> = ({
  data,
  errors,
  onChange,
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Personal Information</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">Tell us about yourself</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <FormField label="First Name" required error={errors.firstName}>
          <Input
            value={data.firstName}
            onChange={(e) => onChange({ firstName: e.target.value })}
            placeholder="Enter your first name"
            error={!!errors.firstName}
          />
        </FormField>

        <FormField label="Last Name" required error={errors.lastName}>
          <Input
            value={data.lastName}
            onChange={(e) => onChange({ lastName: e.target.value })}
            placeholder="Enter your last name"
            error={!!errors.lastName}
          />
        </FormField>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <FormField label="Date of Birth" required error={errors.dateOfBirth}>
          <Input
            type="date"
            value={data.dateOfBirth}
            onChange={(e) => onChange({ dateOfBirth: e.target.value })}
            error={!!errors.dateOfBirth}
          />
        </FormField>

        <FormField label="Gender" required error={errors.gender}>
          <SingleSelect
            options={genderOptions}
            value={data.gender}
            onChange={(value) => onChange({ gender: value || '' })}
            placeholder="Select your gender"
            error={!!errors.gender}
          />
        </FormField>
      </div>
    </div>
  );
};