import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '../pages/client/HomePage';
import LoginPage from '../pages/admin/LoginPage';
import DashboardPage from '../pages/admin/DashboardPage';
import AdminCategories from '../pages/admin/AdminCategories';

import ProtectedRoute from './ProtectedRoute';

interface AppRoutesProps {
    isDark: boolean;
    toggleTheme: () => void;
}

export default function AppRoutes({ isDark, toggleTheme }: AppRoutesProps) {
    return (
        <Routes>
            {/* Route Public */}
            <Route path="/" element={<HomePage isDark={isDark} toggleTheme={toggleTheme} />} />

            {/* Route Connexion Admin */}
            <Route path="/admin/login" element={<LoginPage />} />

            {/* Routes Protegées Admin */}
            <Route element={<ProtectedRoute />}>
                <Route path="/admin" element={<DashboardPage />} />
                <Route path="/admin/categories" element={<AdminCategories />} />
            </Route>

            {/* Redirection si URL inconnue */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}