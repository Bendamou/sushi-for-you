import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'; // IMPORT DE LINK POUR LA NAVIGATION
import type { Dish } from '../hooks/useMenu';
import {
  PlusCircleIcon,
  PencilSimpleIcon,
  TrashIcon,
  SunIcon,
  MoonIcon,
  MagnifyingGlassIcon,
  CookingPotIcon,
  TagIcon // NOUVELLE ICÔNE POUR LES TAGS/CATÉGORIES
} from '@phosphor-icons/react';
import DishModal from './DishModal';

interface AdminViewProps {
  menuData: Dish[];
  onAdd: (p: Dish) => void;
  onUpdate: (id: string, p: Omit<Dish, 'id'>) => void;
  onDelete: (id: string) => void;
}

export default function AdminView({ menuData, onAdd, onUpdate, onDelete }: AdminViewProps) {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Dish | null>(null);

  const [searchTerm, setSearchTerm] = useState('');

  // --- Gestion du Thème (Dark/Light) ---
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('transition', 'background-color 0.3s ease, color 0.3s ease');

    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.classList.add('bg-zinc-950');
      document.body.classList.remove('bg-gray-50');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.add('bg-gray-50');
      document.body.classList.remove('bg-zinc-950');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  // ------------------------------------

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Dish) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmitProduct = async (productData: Omit<Dish, 'id'>) => {
    if (editingProduct?.id) {
      await onUpdate(editingProduct.id, productData);
    } else {
      await onAdd(productData);
    }
    setIsModalOpen(false);
  };

  const filteredData = useMemo(() => {
    if (!searchTerm) return menuData;
    return menuData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [menuData, searchTerm]);

  return (
      <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full animate-fade-in pb-20 selection:bg-gold selection:text-black transition-colors duration-300">

        {/* ================= EN-TÊTE ================= */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">

          <div>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 dark:text-white mb-2 tracking-wide transition-colors">
              {t('dashboard')}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-light flex items-center gap-2 transition-colors">
              <span className="inline-block w-2 h-2 rounded-full bg-gold animate-pulse"></span>
              {t('manage_menu')} • {menuData.length} Plats
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">

            {/* Barre de recherche */}
            <div className="relative flex-grow sm:max-w-xs group">
              <MagnifyingGlassIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gold transition-colors" />
              <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-full text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-gold dark:focus:border-gold focus:ring-1 focus:ring-gold transition-all shadow-sm"
              />
            </div>

            <div className="flex items-center gap-3">
              {/* Bouton Thème */}
              <button
                  onClick={toggleTheme}
                  className="p-2.5 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-gray-200 dark:border-zinc-700 text-gray-500 dark:text-gray-400 hover:text-gold dark:hover:text-gold hover:border-gold/50 dark:hover:border-gold/50 transition-all active:scale-95 shrink-0"
                  aria-label="Basculer le thème"
              >
                {theme === 'light' ? <MoonIcon size={20} weight="fill" /> : <SunIcon size={20} weight="fill" />}
              </button>

              {/* Bouton Catégories & Tags */}
              <Link
                  to="/admin/categories"
                  className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-gray-300 rounded-full hover:text-gold dark:hover:text-gold hover:border-gold/50 dark:hover:border-gold/50 transition-all shadow-sm text-sm font-semibold shrink-0 active:scale-95"
              >
                <TagIcon size={20} weight="fill" className="shrink-0" />
                <span className="hidden sm:inline">Catégories & Tags</span>
              </Link>

              {/* Bouton Ajouter */}
              <button
                  onClick={handleOpenAdd}
                  className="flex-grow sm:flex-grow-0 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold px-4 py-2.5 rounded-full flex items-center justify-center gap-2 hover:bg-gold dark:hover:bg-gold transition-all shadow-md hover:shadow-gold/20 active:scale-95 text-sm shrink-0"
              >
                <PlusCircleIcon size={20} weight="fill" className="shrink-0" />
                <span className="hidden sm:inline">{t('add_dish')}</span>
                <span className="sm:hidden">Ajouter</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================= ÉTAT VIDE ================= */}
        {filteredData.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md rounded-3xl border border-dashed border-gray-300 dark:border-zinc-700 transition-colors">
              <div className="w-16 h-16 bg-gray-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-gray-400 dark:text-zinc-500 mb-6 transition-colors">
                <CookingPotIcon size={32} weight="duotone" />
              </div>
              <h3 className="text-xl font-serif text-gray-900 dark:text-white mb-2 transition-colors">Aucun plat trouvé</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mb-6 transition-colors">
                {searchTerm
                    ? `Aucun résultat pour "${searchTerm}".`
                    : "Votre carte est vide. Commencez par ajouter une création."}
              </p>
              {!searchTerm && (
                  <button onClick={handleOpenAdd} className="text-gold font-medium hover:underline text-sm">
                    + Ajouter un plat
                  </button>
              )}
            </div>
        )}

        {filteredData.length > 0 && (
            <>
              {/* ================= VUE MOBILE : CARTES ================= */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
                {filteredData.map((item) => (
                    <div key={item.id} className="flex bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-3 shadow-sm hover:shadow-md transition-all">

                      <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden border border-gray-100 dark:border-zinc-800 mr-4">
                        <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                      </div>

                      <div className="flex flex-col justify-between flex-grow py-1">
                        <div>
                          <h3 className="font-serif text-base text-gray-900 dark:text-white leading-tight line-clamp-1">{item.name}</h3>
                          <span className="inline-block mt-1 px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 rounded-md transition-colors">
                                        {item.category}
                                    </span>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <span className="font-medium text-gold text-sm">{Number(item.price).toFixed(2)} dh</span>
                          <div className="flex gap-1.5">
                            <button onClick={() => handleOpenEdit(item)} className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40 rounded-lg transition-colors">
                              <PencilSimpleIcon size={16} weight="bold" />
                            </button>
                            <button onClick={() => { if (window.confirm(t('confirm_delete'))) onDelete(item.id!); }} className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded-lg transition-colors">
                              <TrashIcon size={16} weight="bold" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                ))}
              </div>

              {/* ================= VUE DESKTOP : TABLEAU ================= */}
              <div className="hidden md:block bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm transition-colors">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse whitespace-nowrap">

                    <thead>
                    <tr className="bg-gray-50/80 dark:bg-zinc-950/80 border-b border-gray-200 dark:border-zinc-800 transition-colors">
                      <th className="p-5 font-semibold text-xs tracking-wider text-gray-500 dark:text-gray-400 uppercase">{t('image')}</th>
                      <th className="p-5 font-semibold text-xs tracking-wider text-gray-500 dark:text-gray-400 uppercase">{t('name')}</th>
                      <th className="p-5 font-semibold text-xs tracking-wider text-gray-500 dark:text-gray-400 uppercase">{t('category')}</th>
                      <th className="p-5 font-semibold text-xs tracking-wider text-gray-500 dark:text-gray-400 uppercase">{t('price')}</th>
                      <th className="p-5 font-semibold text-xs tracking-wider text-gray-500 dark:text-gray-400 uppercase text-right">{t('actions')}</th>
                    </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100 dark:divide-zinc-800/80">
                    {filteredData.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/40 transition-colors group">
                          <td className="p-4 w-24">
                            <div className="relative w-14 h-14 rounded-xl overflow-hidden shadow-sm border border-gray-200 dark:border-zinc-700">
                              <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.name} />
                            </div>
                          </td>

                          <td className="p-4">
                            <div className="font-serif text-lg text-gray-900 dark:text-gray-100 transition-colors">{item.name}</div>
                            {item.tags && item.tags.length > 0 && (
                                <div className="flex gap-1.5 mt-1">
                                  {item.tags.map(t => (
                                      <span key={t} className="text-[10px] text-gold/80 dark:text-gold uppercase tracking-widest font-semibold">#{t}</span>
                                  ))}
                                </div>
                            )}
                          </td>

                          <td className="p-4">
                                        <span className="px-3 py-1 text-xs uppercase tracking-wider font-semibold bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 rounded-full transition-colors">
                                            {item.category}
                                        </span>
                          </td>

                          <td className="p-4 font-medium text-gray-900 dark:text-gray-100 transition-colors">
                            {Number(item.price).toFixed(2)} dh
                          </td>

                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                              {/* Bouton Éditer (Bleu) */}
                              <button
                                  onClick={() => handleOpenEdit(item)}
                                  className="p-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40 rounded-xl transition-colors"
                                  title="Modifier"
                              >
                                <PencilSimpleIcon size={18} weight="bold" />
                              </button>

                              {/* Bouton Supprimer (Rouge) */}
                              <button
                                  onClick={() => {
                                    if (window.confirm(t('confirm_delete'))) onDelete(item.id!);
                                  }}
                                  className="p-2.5 bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded-xl transition-colors"
                                  title="Supprimer"
                              >
                                <TrashIcon size={18} weight="bold" />
                              </button>
                            </div>
                          </td>
                        </tr>
                    ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
        )}

        {/* ================= MODAL ================= */}
        {isModalOpen && (
            <DishModal
                key={editingProduct ? editingProduct.id : 'new-product'}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleSubmitProduct}
                productToEdit={editingProduct}
            />
        )}
      </main>
  );
}