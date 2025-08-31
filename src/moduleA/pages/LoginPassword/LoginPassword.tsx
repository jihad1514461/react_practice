import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Form, FormField, Input } from '../../../components/ui/Form';
import { ArrowLeft, Lock } from 'lucide-react';
import { useLoginPasswordController } from './LoginPassword.controller';

export const LoginPasswordPage: React.FC = () => {
  const { formState, handlePasswordChange, handleSubmit, goBack } = useLoginPasswordController();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card>
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                <Lock size={24} className="text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Password Login
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Enter your password to continue
            </p>
          </div>

          <Form onSubmit={handleSubmit}>
            <FormField
              label="Password"
              required
              error={formState.error}
            >
              <Input
                type="password"
                value={formState.password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                placeholder="Enter your password"
                error={!!formState.error}
                disabled={formState.isLoading}
              />
            </FormField>

            <div className="space-y-4">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={formState.isLoading}
                className="w-full"
              >
                Sign In
              </Button>
              
              <Button
                type="button"
                variant="ghost"
                size="lg"
                onClick={goBack}
                className="w-full"
                disabled={formState.isLoading}
              >
                <ArrowLeft size={16} className="mr-2" />
                Back to Home
              </Button>
            </div>
          </Form>
        </Card>
      </motion.div>
    </div>
  );
};