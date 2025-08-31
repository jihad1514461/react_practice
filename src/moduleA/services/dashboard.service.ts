import { ApiUtil, StorageUtil } from '../../coreModule/utils';
import { DashboardStats, ChartData } from '../interfaces';

export class DashboardService {
  static async getStats(): Promise<DashboardStats> {
    try {
      const response = await ApiUtil.request<DashboardStats>({
        method: 'GET',
        url: '/dashboard/stats',
      });
      return response.data;
    } catch (error) {
      // Fallback to localStorage simulation
      const mockStats: DashboardStats = {
        totalUsers: 1234,
        totalRevenue: 54321,
        totalOrders: 567,
        conversionRate: 3.2,
      };
      
      StorageUtil.set('dashboard_stats', mockStats);
      return mockStats;
    }
  }

  static async getChartData(): Promise<ChartData[]> {
    try {
      const response = await ApiUtil.request<ChartData[]>({
        method: 'GET',
        url: '/dashboard/chart-data',
      });
      return response.data;
    } catch (error) {
      // Fallback to localStorage simulation
      const mockData: ChartData[] = [
        { name: 'Jan', value: 400 },
        { name: 'Feb', value: 300 },
        { name: 'Mar', value: 600 },
        { name: 'Apr', value: 800 },
        { name: 'May', value: 500 },
        { name: 'Jun', value: 700 },
      ];
      
      StorageUtil.set('chart_data', mockData);
      return mockData;
    }
  }
}