import React from 'react';
import { Outlet } from 'react-router-dom';
import { ModuleAHeader } from './components/ModuleAHeader';
import { ModuleASidebar } from './components/ModuleASidebar';
import { ToastContainer } from '../../components/ui/Toast';

export const ModuleALayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <ModuleAHeader />
      <div className="flex">
        <ModuleASidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
      <ToastContainer />
    </div>
  );
};