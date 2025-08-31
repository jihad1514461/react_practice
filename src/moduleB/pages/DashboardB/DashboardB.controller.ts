import { useState, useEffect } from 'react';
import { DashboardBService } from '../../services';
import { DashboardBState } from './DashboardB.interface';
import { useToastStore } from '../../../coreModule/stores/toast.store';

export const useDashboardBController = () => {
  const { addToast } = useToastStore();
  
  const [state, setState] = useState<DashboardBState>({
    stats: null,
    projects: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      
      const [stats, projects] = await Promise.all([
        DashboardBService.getStats(),
        DashboardBService.getProjects(),
      ]);

      setState(prev => ({
        ...prev,
        stats,
        projects,
        isLoading: false,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: 'Failed to load dashboard data',
        isLoading: false,
      }));
      addToast({ message: 'Failed to load dashboard data', type: 'error' });
    }
  };

  return {
    state,
    loadDashboardData,
  };
};