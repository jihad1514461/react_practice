import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ValidationUtil } from '../../../coreModule/utils';
import { AuthService } from '../../services';
import { useAuthStore } from '../../../coreModule/stores';
import { useToastStore } from '../../../coreModule/stores/toast.store';
import { APP_CONFIG } from '../../../coreModule/config';
import { LoginEmailFormState } from './LoginEmail.interface';

export const useLoginEmailController = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { addToast } = useToastStore();
  
  const [formState, setFormState] = useState<LoginEmailFormState>({
    email: '',
    isLoading: false,
    error: null,
  });

  const handleEmailChange = (email: string) => {
    setFormState(prev => ({
      ...prev,
      email,
      error: null,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!ValidationUtil.email(formState.email)) {
      setFormState(prev => ({ ...prev, error: 'Please enter a valid email address' }));
      return;
    }

    setFormState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await AuthService.loginWithEmail({ email: formState.email });
      login(response.user);
      addToast({ message: 'Login successful!', type: 'success' });
      navigate('/module-a/dashboard-a');
    } catch (error) {
      setFormState(prev => ({ 
        ...prev, 
        error: 'Login failed. Please try again.',
        isLoading: false 
      }));
    }
  };

  const goBack = () => {
    navigate(APP_CONFIG.routes.landing);
  };

  return {
    formState,
    handleEmailChange,
    handleSubmit,
    goBack,
  };
};