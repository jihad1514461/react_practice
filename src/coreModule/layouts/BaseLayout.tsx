import React from 'react';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from '../../components/ui/Toast';

export const BaseLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Outlet />
      <ToastContainer />
    </div>
  );
};