export interface DashboardBStats {
  activeProjects: number;
  completedTasks: number;
  teamMembers: number;
  efficiency: number;
}

export interface Project {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'pending';
  progress: number;
  dueDate: string;
}