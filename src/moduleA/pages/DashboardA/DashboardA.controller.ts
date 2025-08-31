import { useState, useEffect } from 'react';
import { DashboardService } from '../../services';
import { DashboardAState } from './DashboardA.interface';
import { useToastStore } from '../../../coreModule/stores/toast.store';

export const useDashboardAController = () => {
  const { addToast } = useToastStore();
  
  const [state, setState] = useState<DashboardAState>({
    stats: null,
    chartData: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      
      const [stats, chartData] = await Promise.all([
        DashboardService.getStats(),
        DashboardService.getChartData(),
      ]);

      setState(prev => ({
        ...prev,
        stats,
        chartData: Array.isArray(chartData) ? chartData : [
          { name: 'Jan', value: 400 },
          { name: 'Feb', value: 300 },
          { name: 'Mar', value: 600 },
          { name: 'Apr', value: 800 },
          { name: 'May', value: 500 },
          { name: 'Jun', value: 700 },
        ],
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