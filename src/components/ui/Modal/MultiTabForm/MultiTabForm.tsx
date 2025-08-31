import React, { useState } from 'react';
import { Modal } from '../Modal';
import { Tabs } from '../../Tabs';
import { Button } from '../../Button';
import { Form } from '../../Form';
import { PersonalInfoTab } from './PersonalInfoTab';
import { ContactInfoTab } from './ContactInfoTab';
import { PreferencesTab } from './PreferencesTab';

export interface FormData {
  // Personal Info
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  
  // Contact Info
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  
  // Preferences
  notifications: string[];
  theme: string;
  language: string;
  newsletter: boolean;
}

interface MultiTabFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  initialData?: Partial<FormData>;
}

const tabs = [
  { id: 'personal', label: 'Personal Info' },
  { id: 'contact', label: 'Contact Info' },
  { id: 'preferences', label: 'Preferences' },
];

export const MultiTabForm: React.FC<MultiTabFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData = {},
}) => {
  const [activeTab, setActiveTab] = useState('personal');
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    notifications: [],
    theme: 'light',
    language: 'en',
    newsletter: false,
    ...initialData,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
    // Clear errors for updated fields
    const updatedFields = Object.keys(updates) as (keyof FormData)[];
    setErrors(prev => {
      const newErrors = { ...prev };
      updatedFields.forEach(field => delete newErrors[field]);
      return newErrors;
    });
  };

  const validateCurrentTab = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    switch (activeTab) {
      case 'personal':
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        break;
      case 'contact':
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          newErrors.email = 'Please enter a valid email';
        }
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.country) newErrors.country = 'Country is required';
        break;
      case 'preferences':
        if (!formData.theme) newErrors.theme = 'Theme preference is required';
        if (!formData.language) newErrors.language = 'Language is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentTab()) {
      const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
      if (currentIndex < tabs.length - 1) {
        setActiveTab(tabs[currentIndex + 1].id);
      }
    }
  };

  const handlePrevious = () => {
    const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabs[currentIndex - 1].id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateCurrentTab()) {
      onSubmit(formData);
      onClose();
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <PersonalInfoTab
            data={formData}
            errors={errors}
            onChange={updateFormData}
          />
        );
      case 'contact':
        return (
          <ContactInfoTab
            data={formData}
            errors={errors}
            onChange={updateFormData}
          />
        );
      case 'preferences':
        return (
          <PreferencesTab
            data={formData}
            errors={errors}
            onChange={updateFormData}
          />
        );
      default:
        return null;
    }
  };

  const currentTabIndex = tabs.findIndex(tab => tab.id === activeTab);
  const isFirstTab = currentTabIndex === 0;
  const isLastTab = currentTabIndex === tabs.length - 1;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="User Profile Form" size="lg">
      <Form onSubmit={handleSubmit}>
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          className="mb-6"
        />
        
        <div className="min-h-[400px]">
          {renderTabContent()}
        </div>

        <div className="flex justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
          <div>
            {!isFirstTab && (
              <Button
                type="button"
                variant="ghost"
                onClick={handlePrevious}
              >
                Previous
              </Button>
            )}
          </div>
          
          <div className="flex space-x-3">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
            >
              Cancel
            </Button>
            
            {isLastTab ? (
              <Button
                type="submit"
                variant="primary"
                className="bg-gradient-to-r from-blue-500 to-purple-600"
              >
                Submit
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                onClick={handleNext}
                className="bg-gradient-to-r from-blue-500 to-purple-600"
              >
                Next
              </Button>
            )}
          </div>
        </div>
      </Form>
    </Modal>
  );
};