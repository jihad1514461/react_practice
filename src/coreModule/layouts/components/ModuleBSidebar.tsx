import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BarChart3, FolderOpen, TrendingUp, Settings } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const navigation = [
  { name: 'Dashboard', href: '/module-b/dashboard-b', icon: BarChart3 },
  { name: 'Projects', href: '/module-b/projects', icon: FolderOpen },
  { name: 'Analytics', href: '/module-b/analytics', icon: TrendingUp },
  { name: 'Settings', href: '/module-b/settings', icon: Settings },
];

export const ModuleBSidebar: React.FC = () => {
  const location = useLocation();

  return (
    <motion.aside 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-72 bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg shadow-xl border-r border-emerald-200/50 dark:border-gray-700/50 min-h-screen"
    >
      <nav className="mt-8 px-6">
        <div className="mb-8">
          <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
            Navigation
          </h2>
        </div>
        <ul className="space-y-3">
          {navigation.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            
            return (
              <motion.li 
                key={item.name}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={item.href}
                  className={clsx(
                    'flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group',
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-700/50 hover:text-emerald-700 dark:hover:text-emerald-400'
                  )}
                >
                  <Icon 
                    size={20} 
                    className={clsx(
                      'mr-3 transition-transform group-hover:scale-110',
                      isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400'
                    )} 
                  />
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicatorB"
                      className="ml-auto w-2 h-2 bg-white rounded-full"
                    />
                  )}
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>
    </motion.aside>
  );
};