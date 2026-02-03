import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import StaffDashboard from './pages/StaffDashboard';
import EquipmentList from './pages/EquipmentList';
import EquipmentForm from './pages/EquipmentForm';
import UserList from './pages/UserList';
import UserForm from './pages/UserForm';
import RequestList from './pages/RequestList';
import RequestForm from './pages/RequestForm';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import RoleBasedRoute from './components/RoleBasedRoute';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingScreen from './components/LoadingScreen';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function DashboardRoute() {
  const { user } = useAuth();
  return user?.role === 'ADMIN' ? <AdminDashboard /> : <StaffDashboard />;
}

function AppRoutes() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      
      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        
        {/* Dashboard Routes */}
        <Route path="dashboard" element={
          <RoleBasedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <DashboardRoute />
          </RoleBasedRoute>
        } />
        
        {/* Admin-only Routes */}
        <Route path="equipment" element={
          <RoleBasedRoute allowedRoles={['ADMIN']}>
            <EquipmentList />
          </RoleBasedRoute>
        } />
        <Route path="equipment/new" element={
          <RoleBasedRoute allowedRoles={['ADMIN']}>
            <EquipmentForm />
          </RoleBasedRoute>
        } />
        <Route path="equipment/:id" element={
          <RoleBasedRoute allowedRoles={['ADMIN']}>
            <EquipmentForm />
          </RoleBasedRoute>
        } />
        
        <Route path="users" element={
          <RoleBasedRoute allowedRoles={['ADMIN']}>
            <UserList />
          </RoleBasedRoute>
        } />
        <Route path="users/new" element={
          <RoleBasedRoute allowedRoles={['ADMIN']}>
            <UserForm />
          </RoleBasedRoute>
        } />
        <Route path="users/:id" element={
          <RoleBasedRoute allowedRoles={['ADMIN']}>
            <UserForm />
          </RoleBasedRoute>
        } />
        
        {/* Request Routes - Accessible by both Admin and Staff */}
        <Route path="requests" element={
          <RoleBasedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <RequestList />
          </RoleBasedRoute>
        } />
        <Route path="requests/new" element={
          <RoleBasedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <RequestForm />
          </RoleBasedRoute>
        } />
        <Route path="requests/:id" element={
          <RoleBasedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <RequestForm />
          </RoleBasedRoute>
        } />
        
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
          <Router>
            <AppRoutes />
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App; 