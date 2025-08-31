import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { AlertTriangle, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ErrorPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full">
            <AlertTriangle size={48} className="text-red-600 dark:text-red-400" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Oops! Something went wrong
        </h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-md">
          We encountered an unexpected error. Please try again or return to the homepage.
        </p>
        
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate('/')}
          className="inline-flex items-center"
        >
          <Home size={20} className="mr-2" />
          Return Home
        </Button>
      </motion.div>
    </div>
  );
};