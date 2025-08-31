import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BarChart3, Users, Palette, Settings } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const navigation = [
  { name: 'Dashboard', href: '/module-a/dashboard-a', icon: BarChart3 },
  { name: 'Users', href: '/module-a/users', icon: Users },
  { name: 'Components', href: '/module-a/components', icon: Palette },
  { name: 'Settings', href: '/module-a/settings', icon: Settings },
];

export const ModuleASidebar: React.FC = () => {
  const location = useLocation();

  return (
    <motion.aside 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-72 bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg shadow-xl border-r border-blue-200/50 dark:border-gray-700/50 min-h-screen"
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
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700/50 hover:text-blue-700 dark:hover:text-blue-400'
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
                      layoutId="activeIndicatorA"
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