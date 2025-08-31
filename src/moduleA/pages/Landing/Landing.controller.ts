import { useNavigate } from 'react-router-dom';
import { useThemeStore } from '../../../coreModule/stores';
import { APP_CONFIG } from '../../../coreModule/config';

export const useLandingController = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useThemeStore();

  const handleCardClick = (route: string) => {
    navigate(route);
  };

  return {
    theme,
    toggleTheme,
    handleCardClick,
    routes: APP_CONFIG.routes,
  };
};