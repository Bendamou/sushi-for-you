import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { XIcon } from '@phosphor-icons/react';

export interface Dish {
  id?: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  image: string;
  tags?: string[];
  ingredients?: string[];
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  sort_order?: number;
}

interface ClientViewProps {
  dishes: Dish[];
  categories: MenuCategory[];
}

export default function ClientView({ dishes, categories }: ClientViewProps) {
  const { t } = useTranslation();
  const [currentFilterId, setCurrentFilterId] = useState<string>('all');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  // 1. Récupération directe de la catégorie sélectionnée
  const activeCategory = categories.find(
      c => c.id === currentFilterId
  );

  // 2. Filtrage simple des plats
  const filteredDishes = currentFilterId === 'all'
      ? dishes
      : dishes.filter(
          d => d.category === currentFilterId
      );

  {/* === Préparation des filtres (Juste avant votre return) === */}
// On fusionne "Tous" avec les catégories de Supabase pour faire une seule liste
  const allFilters = [
    { id: 'all', label: t('all') || 'Tous' },
    ...categories
  ];

  return (
      <>
        {/* === Menu Section === */}
        <section id="menu-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

          {/* === En-tête Principal === */}
          <div className="text-center mb-12">
            <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-2">
              {t('our_selection') || 'Carte & Dégustation'}
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 dark:text-white mb-4">
              {t('our_menu')}
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto rounded-full opacity-80"></div>
          </div>

          {/* === Boutons de Filtrage en Boucle Infinie (Marquee) === */}
          <div className="relative mb-14 max-w-6xl mx-auto overflow-hidden mask-edges py-4">

            {/* Le conteneur qui s'anime */}
            <div className="flex w-max animate-infinite-scroll hover:[animation-play-state:paused] gap-3 px-4">

              {/* 1ère série originale */}
              {allFilters.map((cat) => {
                const isActive = currentFilterId === cat.id;
                return (
                    <button
                        key={`orig-${cat.id}`}
                        onClick={() => setCurrentFilterId(cat.id)}
                        className={`shrink-0 px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold tracking-widest uppercase transition-all duration-300 border ${
                            isActive
                                ? 'bg-gold text-zinc-950 border-gold shadow-[0_0_20px_rgba(212,175,55,0.4)] font-bold scale-105'
                                : 'bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-800 hover:border-gold/60 hover:text-zinc-900 dark:hover:text-white'
                        }`}
                    >
                      {cat.label}
                    </button>
                );
              })}

              {/* 2ème série (Le clone transparent pour créer la boucle infinie) */}
              {allFilters.map((cat) => {
                const isActive = currentFilterId === cat.id;
                return (
                    <button
                        key={`clone-${cat.id}`}
                        onClick={() => setCurrentFilterId(cat.id)}
                        className={`shrink-0 px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold tracking-widest uppercase transition-all duration-300 border ${
                            isActive
                                ? 'bg-gold text-zinc-950 border-gold shadow-[0_0_20px_rgba(212,175,55,0.4)] font-bold scale-105'
                                : 'bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-800 hover:border-gold/60 hover:text-zinc-900 dark:hover:text-white'
                        }`}
                    >
                      {cat.label}
                    </button>
                );
              })}
            </div>
          </div>

          {/* === En-tête : Titre + Sous-titre de la catégorie active === */}
          {activeCategory && (
              <div className="text-center mb-12 max-w-2xl mx-auto px-4 fade-in">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="w-8 h-px bg-gold/50"></span>
                  <h3 className="text-2xl md:text-3xl font-serif text-gray-900 dark:text-white tracking-wide">
                    {activeCategory.label}
                  </h3>
                  <span className="w-8 h-px bg-gold/50"></span>
                </div>
                {activeCategory.subtitle && (
                    <p className="text-gold italic text-sm md:text-base font-light tracking-wide">
                      "{activeCategory.subtitle}"
                    </p>
                )}
              </div>
          )}

          {/* === Grille des Plats === */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDishes.length === 0 ? (
                <div className="col-span-full text-center py-16 bg-zinc-50 dark:bg-zinc-900/40 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
                  <p className="text-gray-500 font-serif italic text-lg">{t('empty_category')}</p>
                </div>
            ) : (
                filteredDishes.map(item => (
                    <div
                        key={item.id}
                        className="group cursor-pointer rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1"
                        onClick={() => setSelectedDish(item)}
                    >
                      <div className="relative h-72 md:h-80 overflow-hidden mb-4 bg-zinc-100 dark:bg-zinc-900 rounded-lg border border-zinc-200/50 dark:border-zinc-800/80 group-hover:border-gold/40 transition-colors">

                        {/* NOUVEAU : Badges de Tags superposés sur l'image */}
                        {item.tags && item.tags.length > 0 && (
                            <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
                              {item.tags.map(tag => (
                                  <span
                                      key={tag}
                                      className="px-2 py-1 bg-black/60 backdrop-blur-md text-gold text-[9px] font-bold uppercase tracking-widest rounded-sm  shadow-md"
                                  >
            {tag}
          </span>
                              ))}
                            </div>
                        )}

                        <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10 opacity-60 group-hover:opacity-30 transition-opacity duration-500"></div>
                      </div>

                      <div className="flex justify-between items-baseline px-1">
                        <div>
                          <h3 className="text-xl font-serif text-gray-900 dark:text-white group-hover:text-gold transition-colors duration-300">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-lg font-serif font-medium text-gold whitespace-nowrap ms-4">
                          {Number(item.price).toFixed(2)} dh
                        </p>
                      </div>
                    </div>
                ))
            )}
          </div>
        </section>

        {/* === Product Modal === */}
        {selectedDish && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center" role="dialog" aria-modal="true">
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedDish(null)}></div>
              <div className="relative bg-white dark:bg-zinc-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl fade-in">

                {/* Bouton Fermer */}
                <button onClick={() => setSelectedDish(null)} className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/50 dark:bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-black transition-colors border border-transparent hover:border-gold/50 text-gray-900 dark:text-white">
                  <XIcon size={20} />
                </button>

                {/* Section Image & Tags */}
                <div className="md:w-1/2 h-64 md:h-auto relative">

                  {/* NOUVEAU : Badges de Tags superposés sur l'image */}
                  {selectedDish.tags && selectedDish.tags.length > 0 && (
                      <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                        {selectedDish.tags.map(tag => (
                            <span
                                key={tag}
                                className="px-3 py-1 bg-black/60 backdrop-blur-md text-gold text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-sm border border-light shadow-lg"
                            >
                  {/* Si vous avez une traduction, vous pouvez utiliser {t(tag)}, sinon {tag} suffit */}
                              {tag}
                </span>
                        ))}
                      </div>
                  )}

                  <img src={selectedDish.image} alt={selectedDish.name} className="w-full h-full object-cover" />
                </div>

                {/* Section Informations */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col text-start">
                  <h3 className="text-3xl font-serif mb-4 text-gray-900 dark:text-white">{selectedDish.name}</h3>

                  {/* J'ai mis le prix en doré pour rappeler le côté luxe */}
                  <p className="text-2xl font-light mb-6 text-gold">{Number(selectedDish.price).toFixed(2)} dh</p>

                  <div className="w-10 h-px bg-gold/50 mb-6"></div>

                  {selectedDish.description && (
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8 text-sm md:text-base font-light">
                        {selectedDish.description}
                      </p>
                  )}

                  {/* NOUVEAU : Section Ingrédients (Design Luxe) */}
                  {selectedDish.ingredients && selectedDish.ingredients.length > 0 && (
                      <div className="mt-auto pt-6 border-t border-zinc-100 dark:border-zinc-800">
                        <h4 className="text-xs font-serif text-gold uppercase tracking-[0.2em] mb-4">
                          Composition
                        </h4>
                        <ul className="flex flex-wrap gap-x-6 gap-y-3">
                          {selectedDish.ingredients.map((ing, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 font-light tracking-wide">
                                {/* Le petit point doré décoratif */}
                                <span className="w-1 h-1 bg-gold rounded-full opacity-60"></span>
                                {ing}
                              </li>
                          ))}
                        </ul>
                      </div>
                  )}
                </div>
              </div>
            </div>
        )}

      </>
  );
}