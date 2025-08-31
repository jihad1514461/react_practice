import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Form, FormField, Input } from '../../../components/ui/Form';
import { Modal } from '../../../components/ui/Modal';
import { Pagination } from '../../../components/ui/Pagination';
import { SingleSelect } from '../../../components/ui/Select';
import { Plus, Edit, Trash2, Search, Filter } from 'lucide-react';
import { usePagination } from '../../../coreModule/hooks';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

const mockUsers: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active', createdAt: '2024-01-15' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'active', createdAt: '2024-01-20' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'inactive', createdAt: '2024-02-01' },
  { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'Moderator', status: 'active', createdAt: '2024-02-10' },
  { id: '5', name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'active', createdAt: '2024-02-15' },
];

const roleOptions = [
  { value: 'admin', label: 'Admin' },
  { value: 'moderator', label: 'Moderator' },
  { value: 'user', label: 'User' },
];

const statusOptions = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

export const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user',
    status: 'active' as 'active' | 'inactive',
  });

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pagination = usePagination({
    totalItems: filteredUsers.length,
    itemsPerPage: 5,
  });

  const paginatedUsers = filteredUsers.slice(pagination.startIndex, pagination.endIndex);

  const handleCreate = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '', role: 'user', status: 'active' });
    setIsModalOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role.toLowerCase(),
      status: user.status,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (userId: string) => {
    setUsers(users.filter(user => user.id !== userId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingUser) {
      setUsers(users.map(user => 
        user.id === editingUser.id 
          ? { ...user, ...formData, role: formData.role.charAt(0).toUpperCase() + formData.role.slice(1) }
          : user
      ));
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        ...formData,
        role: formData.role.charAt(0).toUpperCase() + formData.role.slice(1),
        createdAt: new Date().toISOString().split('T')[0],
      };
      setUsers([...users, newUser]);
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
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            User Management
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Manage users and their permissions</p>
        </div>
        
        <Button
          variant="primary"
          onClick={handleCreate}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg"
        >
          <Plus size={20} className="mr-2" />
          Add User
        </Button>
      </motion.div>

      <Card className="backdrop-blur-sm bg-white/70 dark:bg-gray-800/70">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-400" />
            <SingleSelect
              options={[{ value: '', label: 'All Status' }, ...statusOptions]}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value || '')}
              placeholder="Filter by status"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-4 px-2 font-semibold text-gray-900 dark:text-white">Name</th>
                <th className="text-left py-4 px-2 font-semibold text-gray-900 dark:text-white">Email</th>
                <th className="text-left py-4 px-2 font-semibold text-gray-900 dark:text-white">Role</th>
                <th className="text-left py-4 px-2 font-semibold text-gray-900 dark:text-white">Status</th>
                <th className="text-left py-4 px-2 font-semibold text-gray-900 dark:text-white">Created</th>
                <th className="text-right py-4 px-2 font-semibold text-gray-900 dark:text-white">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((user, index) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-blue-50/50 dark:hover:bg-gray-700/30 transition-colors"
                >
                  <td className="py-4 px-2">
                    <div className="font-medium text-gray-900 dark:text-white">{user.name}</div>
                  </td>
                  <td className="py-4 px-2 text-gray-600 dark:text-gray-300">{user.email}</td>
                  <td className="py-4 px-2">
                    <span className={clsx(
                      'px-3 py-1 rounded-full text-xs font-medium',
                      user.role === 'Admin' && 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200',
                      user.role === 'Moderator' && 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200',
                      user.role === 'User' && 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                    )}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-2">
                    <span className={clsx(
                      'px-3 py-1 rounded-full text-xs font-medium',
                      user.status === 'active' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200'
                    )}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-gray-600 dark:text-gray-300">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex justify-end space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(user)}
                        className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30"
                      >
                        <Edit size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(user.id)}
                        className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length > 5 && (
          <div className="mt-6 flex justify-center">
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={pagination.goToPage}
            />
          </div>
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingUser ? 'Edit User' : 'Create User'}
      >
        <Form onSubmit={handleSubmit}>
          <FormField label="Name" required>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter user name"
            />
          </FormField>

          <FormField label="Email" required>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter email address"
            />
          </FormField>

          <FormField label="Role" required>
            <SingleSelect
              options={roleOptions}
              value={formData.role}
              onChange={(value) => setFormData({ ...formData, role: value || 'user' })}
            />
          </FormField>

          <FormField label="Status" required>
            <SingleSelect
              options={statusOptions}
              value={formData.status}
              onChange={(value) => setFormData({ ...formData, status: (value as 'active' | 'inactive') || 'active' })}
            />
          </FormField>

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
              className="bg-gradient-to-r from-blue-500 to-purple-600"
            >
              {editingUser ? 'Update' : 'Create'} User
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};