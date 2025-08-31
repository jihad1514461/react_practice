import React from 'react';
import { Outlet } from 'react-router-dom';
import { ModuleBHeader } from './components/ModuleBHeader';
import { ModuleBSidebar } from './components/ModuleBSidebar';
import { ToastContainer } from '../../components/ui/Toast';

export const ModuleBLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <ModuleBHeader />
      <div className="flex">
        <ModuleBSidebar />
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