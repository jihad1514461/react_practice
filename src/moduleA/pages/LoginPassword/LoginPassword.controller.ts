import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ValidationUtil } from '../../../coreModule/utils';
import { AuthService } from '../../services';
import { useAuthStore } from '../../../coreModule/stores';
import { useToastStore } from '../../../coreModule/stores/toast.store';
import { APP_CONFIG } from '../../../coreModule/config';
import { LoginPasswordFormState } from './LoginPassword.interface';

export const useLoginPasswordController = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { addToast } = useToastStore();
  
  const [formState, setFormState] = useState<LoginPasswordFormState>({
    password: '',
    isLoading: false,
    error: null,
  });

  const handlePasswordChange = (password: string) => {
    setFormState(prev => ({
      ...prev,
      password,
      error: null,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!ValidationUtil.password(formState.password)) {
      setFormState(prev => ({ ...prev, error: 'Password must be at least 8 characters' }));
      return;
    }

    setFormState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await AuthService.loginWithPassword({ password: formState.password });
      login(response.user);
      addToast({ message: 'Login successful!', type: 'success' });
      navigate('/module-b/dashboard-b');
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
    handlePasswordChange,
    handleSubmit,
    goBack,
  };
};