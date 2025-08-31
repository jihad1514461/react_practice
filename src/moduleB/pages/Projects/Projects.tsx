import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Form, FormField, Input } from '../../../components/ui/Form';
import { Modal } from '../../../components/ui/Modal';
import { SingleSelect } from '../../../components/ui/Select';
import { Plus, Edit, Trash2, Calendar, Users, Clock } from 'lucide-react';
import clsx from 'clsx';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'completed' | 'on-hold';
  priority: 'low' | 'medium' | 'high';
  progress: number;
  startDate: string;
  dueDate: string;
  teamSize: number;
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'E-commerce Platform',
    description: 'Building a modern e-commerce platform with React and Node.js',
    status: 'active',
    priority: 'high',
    progress: 75,
    startDate: '2024-01-15',
    dueDate: '2024-03-15',
    teamSize: 5,
  },
  {
    id: '2',
    name: 'Mobile App Redesign',
    description: 'Complete redesign of the mobile application UI/UX',
    status: 'planning',
    priority: 'medium',
    progress: 25,
    startDate: '2024-02-01',
    dueDate: '2024-04-01',
    teamSize: 3,
  },
  {
    id: '3',
    name: 'API Integration',
    description: 'Integrating third-party APIs for enhanced functionality',
    status: 'completed',
    priority: 'low',
    progress: 100,
    startDate: '2024-01-01',
    dueDate: '2024-02-01',
    teamSize: 2,
  },
];

const statusOptions = [
  { value: 'planning', label: 'Planning' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'on-hold', label: 'On Hold' },
];

const priorityOptions = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'planning' as Project['status'],
    priority: 'medium' as Project['priority'],
    progress: 0,
    startDate: '',
    dueDate: '',
    teamSize: 1,
  });

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'planning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200';
      case 'active':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
      case 'on-hold':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200';
    }
  };

  const getPriorityColor = (priority: Project['priority']) => {
    switch (priority) {
      case 'low':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      case 'medium':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-200';
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200';
    }
  };

  const handleCreate = () => {
    setEditingProject(null);
    setFormData({
      name: '',
      description: '',
      status: 'planning',
      priority: 'medium',
      progress: 0,
      startDate: '',
      dueDate: '',
      teamSize: 1,
    });
    setIsModalOpen(true);
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      name: project.name,
      description: project.description,
      status: project.status,
      priority: project.priority,
      progress: project.progress,
      startDate: project.startDate,
      dueDate: project.dueDate,
      teamSize: project.teamSize,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (projectId: string) => {
    setProjects(projects.filter(project => project.id !== projectId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingProject) {
      setProjects(projects.map(project => 
        project.id === editingProject.id 
          ? { ...project, ...formData }
          : project
      ));
    } else {
      const newProject: Project = {
        id: Date.now().toString(),
        ...formData,
      };
      setProjects([...projects, newProject]);
    }
    
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
            Project Management
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Manage your projects and track progress</p>
        </div>
        
        <Button
          variant="primary"
          onClick={handleCreate}
          className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg"
        >
          <Plus size={20} className="mr-2" />
          New Project
        </Button>
      </motion.div>

      <div className="grid gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="backdrop-blur-sm bg-white/70 dark:bg-gray-800/70">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {project.name}
                    </h3>
                    <span className={clsx('px-3 py-1 rounded-full text-xs font-medium', getStatusColor(project.status))}>
                      {project.status}
                    </span>
                    <span className={clsx('px-3 py-1 rounded-full text-xs font-medium', getPriorityColor(project.priority))}>
                      {project.priority} priority
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(project)}
                    className="p-2 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
                  >
                    <Edit size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(project.id)}
                    className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                  <Calendar size={16} className="text-emerald-600 dark:text-emerald-400" />
                  <span>Due: {new Date(project.dueDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                  <Users size={16} className="text-emerald-600 dark:text-emerald-400" />
                  <span>{project.teamSize} members</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                  <Clock size={16} className="text-emerald-600 dark:text-emerald-400" />
                  <span>Started: {new Date(project.startDate).toLocaleDateString()}</span>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Progress: <span className="font-medium">{project.progress}%</span>
                </div>
              </div>

              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 h-3 rounded-full shadow-sm"
                />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? 'Edit Project' : 'Create Project'}
        size="lg"
      >
        <Form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4">
            <FormField label="Project Name" required>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter project name"
              />
            </FormField>

            <FormField label="Team Size" required>
              <Input
                type="number"
                min="1"
                value={formData.teamSize}
                onChange={(e) => setFormData({ ...formData, teamSize: parseInt(e.target.value) || 1 })}
                placeholder="Number of team members"
              />
            </FormField>
          </div>

          <FormField label="Description" required>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the project..."
            />
          </FormField>

          <div className="grid md:grid-cols-3 gap-4">
            <FormField label="Status" required>
              <SingleSelect
                options={statusOptions}
                value={formData.status}
                onChange={(value) => setFormData({ ...formData, status: (value as Project['status']) || 'planning' })}
              />
            </FormField>

            <FormField label="Priority" required>
              <SingleSelect
                options={priorityOptions}
                value={formData.priority}
                onChange={(value) => setFormData({ ...formData, priority: (value as Project['priority']) || 'medium' })}
              />
            </FormField>

            <FormField label="Progress %" required>
              <Input
                type="number"
                min="0"
                max="100"
                value={formData.progress}
                onChange={(e) => setFormData({ ...formData, progress: parseInt(e.target.value) || 0 })}
                placeholder="0-100"
              />
            </FormField>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField label="Start Date" required>
              <Input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </FormField>

            <FormField label="Due Date" required>
              <Input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              />
            </FormField>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="bg-gradient-to-r from-emerald-500 to-teal-600"
            >
              {editingProject ? 'Update' : 'Create'} Project
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};