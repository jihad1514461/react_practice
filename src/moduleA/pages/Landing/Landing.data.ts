import { Mail, Lock } from 'lucide-react';
import { LoginCard } from './Landing.interface';
import { APP_CONFIG } from '../../../coreModule/config';

export const loginCards: LoginCard[] = [
  {
    id: 'email',
    title: 'Email Login',
    description: 'Sign in with your email address',
    route: APP_CONFIG.routes.loginEmail,
    icon: Mail,
  },
  {
    id: 'password',
    title: 'Password Login',
    description: 'Quick password authentication',
    route: APP_CONFIG.routes.loginPassword,
    icon: Lock,
  },
];