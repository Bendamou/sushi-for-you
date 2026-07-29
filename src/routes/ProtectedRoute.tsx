import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.ts';

export default function ProtectedRoute() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark">
                <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    // Si pas connecté, redirection automatique vers la page de login admin
    if (!user) {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
}