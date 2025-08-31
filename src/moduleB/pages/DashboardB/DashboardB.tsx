import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../../components/ui/Card';
import { useDashboardBController } from './DashboardB.controller';
import { Folder, CheckSquare, Users, Zap } from 'lucide-react';
import clsx from 'clsx';

export const DashboardBPage: React.FC = () => {
  const { state } = useDashboardBController();

  if (state.isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Dashboard B
        </h1>

        {state.stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <Folder size={24} className="text-purple-600 dark:text-purple-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Active Projects</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {state.stats.activeProjects}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <CheckSquare size={24} className="text-green-600 dark:text-green-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Completed Tasks</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {state.stats.completedTasks}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Users size={24} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Team Members</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {state.stats.teamMembers}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                  <Zap size={24} className="text-orange-600 dark:text-orange-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Efficiency</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {state.stats.efficiency}%
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Current Projects
          </h3>
          <div className="space-y-4">
            {Array.isArray(state.projects) && state.projects.length > 0 ? (
              state.projects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {project.name}
                      </h4>
                      <span
                        className={clsx(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          getStatusColor(project.status)
                        )}
                      >
                        {project.status}
                      </span>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div
                            className="bg-purple-600 h-2 rounded-full transition-all"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {project.progress}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-300">Due</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {new Date(project.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div
                className="text-center py-8 text-gray-500 dark:text-gray-400"
              >
                No projects available
              </div>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};