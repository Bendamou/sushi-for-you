import React, { useState } from 'react'; // N'oubliez pas d'importer useState
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

import ClientView from '../../components/ClientView';
import { useMenu } from '../../hooks/useMenu';

import heroPoster from '../../assets/images/suchi_for_you.jpg';
import { useTranslation } from "react-i18next";

interface HomePageProps {
    isDark: boolean;
    toggleTheme: () => void;
}

export default function HomePage({ isDark, toggleTheme }: HomePageProps) {
    const { t } = useTranslation();
    const { dishes, categories, loading } = useMenu();

    // État pour contrôler l'affichage de la vidéo d'intro
    const [showSplash, setShowSplash] = useState(() => {
        if (typeof window !== 'undefined') {
            return window.innerWidth >= 768;
        }
        return true;
    });

    return (
        <>
            {/* === SPLASH SCREEN (Vidéo d'intro avec logo) === */}
            {showSplash && (
                <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden">

                    {/* === EFFETS DE LUMIÈRE (Lueurs/Glows) === */}
                    {/* Lueur douce en haut (Couleur Or/Ambre) */}
                    <div className="absolute top-[-10%] left-0 right-0 h-[40vh] bg-amber-500/20 blur-[100px] animate-pulse pointer-events-none z-0"></div>

                    {/* Lueur douce en bas (Couleur Orange Profond) avec un petit délai pour le rythme */}
                    <div className="absolute bottom-[-10%] left-0 right-0 h-[40vh] bg-orange-700/20 blur-[100px] animate-pulse delay-700 pointer-events-none z-0"></div>

                    {/* === VIDÉO === */}
                    <video
                        autoPlay
                        muted // Obligatoire
                        playsInline
                        onEnded={() => setShowSplash(false)}
                        className="w-full h-full object-contain md:object-cover relative z-10"
                    >
                        <source src="/videos/splach.webm" type="video/webm" />
                    </video>

                    {/* === BOUTON === */}
                    <button
                        onClick={() => setShowSplash(false)}
                        className="absolute bottom-10 right-10 text-white/50 hover:text-white tracking-[0.2em] uppercase text-xs transition-colors z-20"
                    >
                        Passer l'intro
                    </button>
                </div>
            )}

            {/* === SITE PRINCIPAL ===
                Il se charge en arrière-plan. Quand showSplash devient false,
                opacity-0 passe à opacity-100 pour un fondu fluide.
            */}
            <div className={`min-h-screen flex flex-col transition-opacity duration-1000 ${showSplash ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                <Navbar isDark={isDark} toggleTheme={toggleTheme} />
                <main className="flex-grow pt-18 fade-in block">

                    {/* === Hero Section === */}
                    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 z-0">
                            <video
                                autoPlay loop muted playsInline preload="auto" poster={heroPoster}
                                className="w-full h-full object-cover opacity-80 dark:opacity-40"
                            >
                                <source src="/videos/suchi_for_you.webm" type="video/webm" />
                                <source src="/videos/suchi_for_you.mp4" type="video/mp4" />
                            </video>
                            <div className="absolute inset-0 bg-gradient-to-t from-light via-transparent to-transparent dark:from-dark"></div>
                        </div>
                        <div className="relative z-10 text-center px-4">
                            <p className="text-gold font-serif text-sm md:text-lg uppercase tracking-[0.3em] mb-4">{t('art_japonais')}</p>
                            <h1 className="text-5xl md:text-7xl font-serif mb-6 text-gray-900 dark:text-white whitespace-pre-line">{t('essence_gout')}</h1>
                            <p className="max-w-xl mx-auto text-gray-700 dark:text-gray-300 mb-8 text-lg">{t('desc_hero')}</p>
                            <a href="#menu-section" className="inline-block border border-gray-900 dark:border-white px-8 py-3 uppercase tracking-wider text-sm hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300">
                                {t('discover')}
                            </a>
                        </div>
                    </section>

                    {loading ? (
                        <div
                            className="flex-grow flex items-center justify-center min-h-[60vh]"
                            role="status"
                            aria-label="Chargement du menu"
                        >
                            <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : (
                        <ClientView dishes={dishes} categories={categories} />
                    )}

                </main>

                <Footer/>
            </div>
        </>
    );
}