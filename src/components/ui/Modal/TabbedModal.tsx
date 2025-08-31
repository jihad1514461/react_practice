import React, { useState } from 'react';
import { Modal } from './Modal';
import { Tabs } from '../Tabs';

interface TabContent {
  id: string;
  label: string;
  component: React.ComponentType;
}

interface TabbedModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  tabs: TabContent[];
  defaultTab?: string;
}

export const TabbedModal: React.FC<TabbedModalProps> = ({
  isOpen,
  onClose,
  title,
  tabs,
  defaultTab,
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const activeTabContent = tabs.find(tab => tab.id === activeTab);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="lg">
      <Tabs
        tabs={tabs.map(tab => ({ id: tab.id, label: tab.label }))}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      <div className="mt-6">
        {activeTabContent && <activeTabContent.component />}
      </div>
    </Modal>
  );
};