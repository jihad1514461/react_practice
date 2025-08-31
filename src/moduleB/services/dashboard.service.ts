import { ApiUtil, StorageUtil } from '../../coreModule/utils';
import { DashboardBStats, Project } from '../interfaces';

export class DashboardBService {
  static async getStats(): Promise<DashboardBStats> {
    try {
      const response = await ApiUtil.request<DashboardBStats>({
        method: 'GET',
        url: '/dashboard-b/stats',
      });
      return response.data;
    } catch (error) {
      // Fallback to localStorage simulation
      const mockStats: DashboardBStats = {
        activeProjects: 12,
        completedTasks: 89,
        teamMembers: 8,
        efficiency: 94.5,
      };
      
      StorageUtil.set('dashboard_b_stats', mockStats);
      return mockStats;
    }
  }

  static async getProjects(): Promise<Project[]> {
    try {
      const response = await ApiUtil.request<Project[]>({
        method: 'GET',
        url: '/dashboard-b/projects',
      });
      return response.data;
    } catch (error) {
      // Fallback to localStorage simulation
      const mockProjects: Project[] = [
        {
          id: '1',
          name: 'Website Redesign',
          status: 'active',
          progress: 75,
          dueDate: '2025-02-15',
        },
        {
          id: '2',
          name: 'Mobile App',
          status: 'active',
          progress: 45,
          dueDate: '2025-03-01',
        },
        {
          id: '3',
          name: 'API Integration',
          status: 'completed',
          progress: 100,
          dueDate: '2025-01-20',
        },
      ];
      
      StorageUtil.set('projects', mockProjects);
      return mockProjects;
    }
  }
}