import { useAuth } from '../../hooks/useAuth';
import { useMenu } from '../../hooks/useMenu';
import AdminView from '../../components/AdminView';
import { useNavigate } from 'react-router-dom';
import { SignOutIcon, ArrowLeftIcon } from '@phosphor-icons/react';
import logo from "../../assets/images/suchi_logo.jpeg";

export default function DashboardPage() {
    const { user, signOut } = useAuth();
    const { menuData, addProduct, updateProduct, deleteProduct } = useMenu();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 transition-colors duration-300">

            {/* ================= EN-TÊTE (HEADER) ================= */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-zinc-800 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex justify-between items-center">

                    {/* Identité / Utilisateur */}
                    <div className="flex items-center gap-3">
                        {/* Logo redimensionné et aligné horizontalement */}
                        <img
                            src={logo}
                            alt="Logo Sushi For You"
                            className="w-11 h-11 sm:w-13 sm:h-13 object-contain rounded-full border border-gray-200 dark:border-zinc-800 p-0.5 shadow-sm transition-colors"
                        />

                        <div className="flex flex-col">
                            <h1 className="text-base sm:text-lg font-serif text-gray-900 dark:text-white tracking-wide leading-tight">
                                Panneau d'Administration
                            </h1>
                            <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 font-light truncate max-w-[150px] sm:max-w-xs">
                                {user?.email}
                            </p>
                        </div>
                    </div>

                    {/* Actions de navigation */}
                    <div className="flex items-center gap-3 sm:gap-6">
                        {/* Bouton Retour */}
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gold dark:hover:text-gold transition-colors"
                        >
                            <ArrowLeftIcon size={16} />
                            <span className="hidden sm:inline">Voir le site</span>
                        </button>

                        {/* Séparateur vertical (caché sur mobile) */}
                        <div className="hidden sm:block w-px h-6 bg-gray-200 dark:bg-zinc-700"></div>

                        {/* Bouton Déconnexion */}
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 transition-colors active:scale-95"
                            title="Se déconnecter"
                        >
                            <span className="hidden sm:inline">Déconnexion</span>
                            <SignOutIcon size={16} weight="bold" />
                        </button>
                    </div>
                </div>
            </header>

            {/* ================= CONTENU PRINCIPAL ================= */}
            {/* Le padding-top (pt-24) est déjà géré à l'intérieur du composant AdminView */}
            <AdminView
                menuData={menuData}
                onAdd={addProduct}
                onUpdate={updateProduct}
                onDelete={deleteProduct}
            />

        </div>
    );
}