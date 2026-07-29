import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import {
    EnvelopeSimpleIcon,
    LockKeyIcon,
    CircleNotchIcon,
    ArrowLeftIcon,
    WarningCircleIcon
} from '@phosphor-icons/react';

import logo from '../../assets/images/suchi_logo.jpeg'

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const { error } = await supabase.auth.signInWithPassword({ email, password });

        setLoading(false);

        if (error) {
            setError('Identifiants incorrects. Veuillez réessayer.');
        } else {
            navigate('/admin');
        }
    };

    return (
        <div className="min-h-screen w-full flex flex-col lg:flex-row bg-gray-950 text-white selection:bg-gold selection:text-black">

            {/* ================= PANNEAU HAUT/GAUCHE (Image & Branding) ================= */}
            {/* Sur mobile : prend 35vh (35% de la hauteur). Sur PC : prend 50% de la largeur. */}
            <div className="relative w-full h-[35vh] lg:h-auto lg:min-h-screen lg:w-1/2 flex items-end p-6 lg:p-12 overflow-hidden bg-zinc-900">
                {/* Image d'arrière-plan haute définition */}
                <img
                    src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1400&q=80"
                    alt="Sushi Art"
                    className="absolute inset-0 w-full h-full object-cover object-center scale-105 filter brightness-75"
                />

                {/* Overlays Dégradés pour un effet sombre et luxueux */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-950/80 hidden lg:block" />

                {/* Bouton Retour au site */}
                <Link
                    to="/"
                    className="absolute top-6 left-6 lg:top-8 lg:left-8 z-20 flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-gold transition-colors py-2.5 px-4 rounded-full bg-black/40 backdrop-blur-md border border-white/10"
                >
                    <ArrowLeftIcon size={14} />
                    Retour au site
                </Link>

                {/* Contenu textuel sur l'image (Caché sur très petits écrans pour ne pas surcharger) */}
                <div className="relative z-10 max-w-lg hidden sm:block">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-widest mb-4 backdrop-blur-md">
                        Espace Administrateur
                    </div>
                    <h2 className="text-2xl lg:text-4xl font-serif text-white mb-2 lg:mb-4 leading-tight">
                        L'art du sushi d'exception à portée de main.
                    </h2>
                    <p className="text-gray-300 text-xs lg:text-sm font-light leading-relaxed hidden lg:block">
                        Gérez votre carte, vos prix et vos créations culinaires en temps réel sur la plateforme Sushi For You.
                    </p>
                </div>
            </div>

            {/* ================= PANNEAU BAS/DROIT (Formulaire Login) ================= */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center p-6 sm:p-12 lg:p-16 relative bg-gray-950 flex-grow">

                {/* Conteneur Formulaire (Centré verticalement) */}
                <div className="w-full max-w-md mx-auto my-auto">

                    {/* En-tête du Formulaire avec l'IMAGE DU LOGO */}
                    <div className="mb-8 lg:mb-10 text-center lg:text-left">
                        <img
                            src={logo}
                            alt="Logo Sushi For You"
                            className="w-16 h-16 object-contain mb-6 mx-auto lg:mx-0 rounded-full"
                        />

                        <h1
                            className="text-4xl sm:text-5xl text-white mb-2 tracking-widest drop-shadow-lg"
                            style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
                        >
                            Sushi For You<span className="text-gold not-italic font-bold">.</span>
                        </h1>
                        <p className="text-gray-400 text-sm font-light">
                            Veuillez vous identifier pour accéder au tableau de bord.
                        </p>
                    </div>

                    {/* Message d'erreur */}
                    {error && (
                        <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-2xl p-4 mb-6 backdrop-blur-md animate-fade-in">
                            <WarningCircleIcon size={20} className="shrink-0 text-red-400" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Formulaire */}
                    <form onSubmit={handleLogin} className="space-y-6">

                        {/* Champ Email */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                                Identifiant / Email
                            </label>
                            <div className="relative flex items-center">
                                <EnvelopeSimpleIcon size={20} className="absolute left-4 text-gray-500 pointer-events-none" />
                                <input
                                    type="email"
                                    required
                                    autoComplete="username"
                                    placeholder="admin@sushiforyou.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-zinc-900/90 border border-zinc-800 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                                />
                            </div>
                        </div>

                        {/* Champ Mot de passe */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                                Mot de passe
                            </label>
                            <div className="relative flex items-center">
                                <LockKeyIcon size={20} className="absolute left-4 text-gray-500 pointer-events-none" />
                                <input
                                    type="password"
                                    required
                                    autoComplete="current-password"
                                    placeholder="••••••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-zinc-900/90 border border-zinc-800 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                                />
                            </div>
                        </div>

                        {/* Bouton de Soumission */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gold hover:bg-yellow-500 text-black font-semibold py-4 rounded-xl transition-all shadow-lg shadow-gold/20 hover:shadow-gold/30 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 text-sm tracking-wide"
                        >
                            {loading ? (
                                <>
                                    <CircleNotchIcon size={18} className="animate-spin" />
                                    <span>Connexion en cours...</span>
                                </>
                            ) : (
                                <span>Accéder au Dashboard</span>
                            )}
                        </button>
                    </form>
                </div>

                {/* Bas de page (Footer) */}
                <div className="text-center lg:text-left text-xs text-gray-600 font-light tracking-wide mt-12">
                    © {new Date().getFullYear()} Sushi For You. Tous droits réservés.
                </div>
            </div>
        </div>
    );
}