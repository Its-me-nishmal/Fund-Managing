
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageStudents from './pages/admin/ManageStudents';
import StudentDashboard from './pages/student/StudentDashboard';
import AdminLayout from './components/admin/AdminLayout';
import StudentLayout from './components/student/StudentLayout';
import ToastContainer from './components/ui/Toast';

const PrivateRoute = ({ children, role }: { children: React.ReactNode, role: 'admin' | 'student' }) => {
  const { user } = useAppContext();
  if (!user || user.role !== role) {
    return <Navigate to="/" />;
  }
  return <>{children}</>;
};

const AppRoutes = () => {
    const { user } = useAppContext();

    return (
        <Routes>
            <Route path="/" element={!user ? <Login /> : <Navigate to={`/${user.role}/dashboard`} />} />
            
            <Route path="/admin" element={<PrivateRoute role="admin"><AdminLayout /></PrivateRoute>}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="students" element={<ManageStudents />} />
            </Route>

            <Route path="/student" element={<PrivateRoute role="student"><StudentLayout /></PrivateRoute>}>
                <Route path="dashboard" element={<StudentDashboard />} />
            </Route>

            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}

const App = () => {
  return (
    <AppProvider>
        <HashRouter>
            <AppRoutes />
            <ToastContainer />
        </HashRouter>
    </AppProvider>
  );
};

export default App;
