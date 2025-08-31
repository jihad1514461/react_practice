import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BaseLayout, ModuleALayout, ModuleBLayout } from './coreModule/layouts';
import { useThemeStore } from './coreModule/stores';
import { useAuthStore } from './coreModule/stores/auth.store';

// Page imports
import { LandingPage } from './moduleA/pages/Landing/Landing';
import { LoginEmailPage } from './moduleA/pages/LoginEmail/LoginEmail';
import { LoginPasswordPage } from './moduleA/pages/LoginPassword/LoginPassword';
import { DashboardAPage } from './moduleA/pages/DashboardA/DashboardA';
import { UsersPage } from './moduleA/pages/Users/Users';
import { ComponentsPage } from './moduleA/pages/Components/Components';
import { DashboardBPage } from './moduleB/pages/DashboardB/DashboardB';
import { ProjectsPage } from './moduleB/pages/Projects/Projects';
import { AnalyticsPage } from './moduleB/pages/Analytics/Analytics';
import { ErrorPage } from './pages/Error/Error';
import { NotFoundPage } from './pages/NotFound/NotFound';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
};

function App() {
  const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<BaseLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="login/email" element={<LoginEmailPage />} />
          <Route path="login/password" element={<LoginPasswordPage />} />
          <Route path="error" element={<ErrorPage />} />
          <Route path="404" element={<NotFoundPage />} />
        </Route>
        
        <Route path="/module-a" element={
          <ProtectedRoute>
            <ModuleALayout />
          </ProtectedRoute>
        }>
          <Route path="dashboard-a" element={<DashboardAPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="components" element={<ComponentsPage />} />
        </Route>
        
        <Route path="/module-b" element={
          <ProtectedRoute>
            <ModuleBLayout />
          </ProtectedRoute>
        }>
          <Route path="dashboard-b" element={<DashboardBPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
        </Route>
        
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;