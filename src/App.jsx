import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Layout from './layouts/Layout';

// Import Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Flocks from './pages/Flocks';
import Eggs from './pages/Eggs';
import Supplies from './pages/Supplies';
import Reports from './pages/Reports';
import ConfigHome from './pages/ConfigHome';

// Import Config Sub-pages
import UsersConfig from './pages/config/UsersConfig';
import RolesConfig from './pages/config/RolesConfig';
import PermissionsConfig from './pages/config/PermissionsConfig';
import BreedsConfig from './pages/config/BreedsConfig';
import BarnsConfig from './pages/config/BarnsConfig';
import EggTypesConfig from './pages/config/EggTypesConfig';
import MeasurementUnitsConfig from './pages/config/MeasurementUnitsConfig';
import SupplyCategoriesConfig from './pages/config/SupplyCategoriesConfig';
import SupplyActionsConfig from './pages/config/SupplyActionsConfig';
import BackupConfig from './pages/config/BackupConfig';

// Protected Route Wrapper
function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? <Layout>{children}</Layout> : <Navigate to="/auth/login" replace />;
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/auth/login" element={<Login />} />
          <Route path="/login" element={<Navigate to="/auth/login" replace />} />

          {/* Protected Application Routes */}
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/flocks" element={<PrivateRoute><Flocks /></PrivateRoute>} />
          <Route path="/eggs" element={<PrivateRoute><Eggs /></PrivateRoute>} />
          <Route path="/supplies" element={<PrivateRoute><Supplies /></PrivateRoute>} />
          <Route path="/reports" element={<PrivateRoute><Reports /></PrivateRoute>} />
          
          {/* Config Routes */}
          <Route path="/config" element={<PrivateRoute><ConfigHome /></PrivateRoute>} />
          <Route path="/config/users" element={<PrivateRoute><UsersConfig /></PrivateRoute>} />
          <Route path="/config/roles" element={<PrivateRoute><RolesConfig /></PrivateRoute>} />
          <Route path="/config/permissions" element={<PrivateRoute><PermissionsConfig /></PrivateRoute>} />
          <Route path="/config/breeds" element={<PrivateRoute><BreedsConfig /></PrivateRoute>} />
          <Route path="/config/barns" element={<PrivateRoute><BarnsConfig /></PrivateRoute>} />
          <Route path="/config/egg-types" element={<PrivateRoute><EggTypesConfig /></PrivateRoute>} />
          <Route path="/config/measurement-units" element={<PrivateRoute><MeasurementUnitsConfig /></PrivateRoute>} />
          <Route path="/config/supply-categories" element={<PrivateRoute><SupplyCategoriesConfig /></PrivateRoute>} />
          <Route path="/config/supply-actions" element={<PrivateRoute><SupplyActionsConfig /></PrivateRoute>} />
          <Route path="/config/backup" element={<PrivateRoute><BackupConfig /></PrivateRoute>} />

          {/* Default Redirections */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
