import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Form, FormField, Input } from '../../../components/ui/Form';
import { Modal } from '../../../components/ui/Modal';
import { MultiTabForm, FormData } from '../../../components/ui/Modal/MultiTabForm/MultiTabForm';
import { Tabs } from '../../../components/ui/Tabs';
import { SingleSelect, MultiSelect } from '../../../components/ui/Select';
import { Toast } from '../../../components/ui/Toast';
import { Pagination } from '../../../components/ui/Pagination';
import { useToastStore } from '../../../coreModule/stores/toast.store';
import { useToggle } from '../../../coreModule/hooks';
import { 
  Palette, 
  MousePointer, 
  Square, 
  Type, 
  List, 
  Bell,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff
} from 'lucide-react';

const componentTabs = [
  { id: 'buttons', label: 'Buttons' },
  { id: 'forms', label: 'Forms' },
  { id: 'modals', label: 'Modals' },
  { id: 'selects', label: 'Selects' },
  { id: 'cards', label: 'Cards' },
  { id: 'pagination', label: 'Pagination' },
];

const selectOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export const ComponentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('buttons');
  const [isModalOpen, toggleModal] = useToggle();
  const [isMultiTabModalOpen, toggleMultiTabModal] = useToggle();
  const [singleSelectValue, setSingleSelectValue] = useState<string>('');
  const [multiSelectValue, setMultiSelectValue] = useState<string[]>([]);
  const [showPassword, toggleShowPassword] = useToggle();
  const { addToast } = useToastStore();

  const handleToastDemo = (type: 'success' | 'error' | 'warning' | 'info') => {
    const messages = {
      success: 'Operation completed successfully!',
      error: 'Something went wrong. Please try again.',
      warning: 'Please review your input before proceeding.',
      info: 'Here\'s some helpful information for you.',
    };
    addToast({ message: messages[type], type });
  };

  const handleFormSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    addToast({ 
      message: `Profile updated for ${data.firstName} ${data.lastName}!`, 
      type: 'success' 
    });
  };

  const renderButtonsTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Button Variants</h3>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Button Sizes</h3>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Button States</h3>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary" loading>Loading</Button>
          <Button variant="primary" disabled>Disabled</Button>
          <Button variant="primary">
            <MousePointer size={16} className="mr-2" />
            With Icon
          </Button>
        </div>
      </div>
    </div>
  );

  const renderFormsTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Form Elements</h3>
        <Card className="max-w-md">
          <Form onSubmit={(e) => e.preventDefault()}>
            <FormField label="Full Name" required>
              <Input placeholder="Enter your full name" />
            </FormField>

            <FormField label="Email Address" required>
              <Input type="email" placeholder="Enter your email" />
            </FormField>

            <FormField label="Password" required>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={toggleShowPassword}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </FormField>

            <FormField label="Bio">
              <textarea
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                rows={3}
                placeholder="Tell us about yourself..."
              />
            </FormField>

            <Button type="submit" variant="primary" className="w-full">
              Submit Form
            </Button>
          </Form>
        </Card>
      </div>
    </div>
  );

  const renderModalsTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Modal Examples</h3>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary" onClick={toggleModal}>
            Open Modal
          </Button>
          <Button variant="secondary" onClick={toggleMultiTabModal}>
            Multi-Tab Form
          </Button>
          <Button variant="secondary" onClick={() => handleToastDemo('success')}>
            Success Toast
          </Button>
          <Button variant="ghost" onClick={() => handleToastDemo('error')}>
            Error Toast
          </Button>
          <Button variant="danger" onClick={() => handleToastDemo('warning')}>
            Warning Toast
          </Button>
        </div>
      </div>
    </div>
  );

  const renderSelectsTab = () => (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Single Select</h3>
          <Card>
            <FormField label="Choose an option">
              <SingleSelect
                options={selectOptions}
                value={singleSelectValue}
                onChange={(value) => setSingleSelectValue(value || '')}
                placeholder="Select one option..."
              />
            </FormField>
            {singleSelectValue && (
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                Selected: <span className="font-medium">{selectOptions.find(opt => opt.value === singleSelectValue)?.label}</span>
              </p>
            )}
          </Card>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Multi Select</h3>
          <Card>
            <FormField label="Choose multiple options">
              <MultiSelect
                options={selectOptions}
                value={multiSelectValue}
                onChange={setMultiSelectValue}
                placeholder="Select multiple options..."
              />
            </FormField>
            {multiSelectValue.length > 0 && (
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                Selected: <span className="font-medium">{multiSelectValue.length} option(s)</span>
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );

  const renderCardsTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Card Variations</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <Card hover>
            <div className="text-center">
              <Square size={32} className="mx-auto text-blue-600 dark:text-blue-400 mb-4" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Hover Card</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">This card has hover effects</p>
            </div>
          </Card>

          <Card padding="sm">
            <div className="text-center">
              <Type size={32} className="mx-auto text-green-600 dark:text-green-400 mb-4" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Small Padding</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Compact card layout</p>
            </div>
          </Card>

          <Card padding="lg">
            <div className="text-center">
              <List size={32} className="mx-auto text-purple-600 dark:text-purple-400 mb-4" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Large Padding</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Spacious card layout</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderPaginationTab = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(10);

    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Pagination Component</h3>
          <Card>
            <div className="space-y-6">
              <div className="flex items-center justify-center space-x-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Total Pages:
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={totalPages}
                  onChange={(e) => {
                    const newTotal = parseInt(e.target.value) || 1;
                    setTotalPages(newTotal);
                    if (currentPage > newTotal) {
                      setCurrentPage(1);
                    }
                  }}
                  className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white text-center"
                />
              </div>
              
              <div className="text-center py-4">
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Current page: <span className="font-semibold">{currentPage}</span> of {totalPages}
              </p>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'buttons':
        return renderButtonsTab();
      case 'forms':
        return renderFormsTab();
      case 'modals':
        return renderModalsTab();
      case 'selects':
        return renderSelectsTab();
      case 'cards':
        return renderCardsTab();
      case 'pagination':
        return renderPaginationTab();
      default:
        return renderButtonsTab();
    }
  };

  return (
    <>
      <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg">
            <Palette size={32} className="text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          UI Components Showcase
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Explore our comprehensive collection of beautiful, accessible, and interactive UI components
        </p>
      </motion.div>

      <Card className="backdrop-blur-sm bg-white/70 dark:bg-gray-800/70">
        <Tabs
          tabs={componentTabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          className="mb-8"
        />
        
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderTabContent()}
        </motion.div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={toggleModal}
        title="Example Modal"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-300">
            This is an example modal dialog. You can put any content here, including forms, images, or other components.
          </p>
          <div className="flex justify-end space-x-3">
            <Button variant="ghost" onClick={toggleModal}>
              Cancel
            </Button>
            <Button variant="primary" onClick={toggleModal}>
              Confirm
            </Button>
          </div>
        </div>
      </Modal>
      </div>
      <MultiTabForm
        isOpen={isMultiTabModalOpen}
        onClose={toggleMultiTabModal}
        onSubmit={handleFormSubmit}
        initialData={{
          firstName: 'John',
          lastName: 'Doe',
          theme: 'light',
          language: 'en',
        }}
      />
    </>
  );
};