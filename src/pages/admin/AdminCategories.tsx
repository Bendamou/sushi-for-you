import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase.ts';
import { Link } from 'react-router-dom'; // Pour le bouton de retour
import {
    PlusIcon,
    TrashIcon,
    TagIcon,
    FoldersIcon,
    ArrowLeft // Ajout de l'icône de retour
} from '@phosphor-icons/react';

// Interface mise à jour pour correspondre EXACTEMENT à votre table "categories"
interface Category {
    id: string;
    label: string;
    subtitle: string;
    sort_order?: number;
}

interface Tag {
    id: string;
    name: string;
}

export default function AdminCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [tags, setTags] = useState<Tag[]>([]);

    const [newCategoryName, setNewCategoryName] = useState('');
    const [newTagName, setNewTagName] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    // --- 1. LECTURE DES DONNÉES ---
    const fetchData = async () => {
        const { data: catData, error: catError } = await supabase.from('categories').select('*');
        if (catError) console.error("Erreur catégories:", catError);
        else if (catData) setCategories(catData);

        const { data: tagData, error: tagError } = await supabase.from('tags').select('*');
        if (tagError) console.error("Erreur tags:", tagError);
        else if (tagData) setTags(tagData);
    };

    useEffect(() => {
        fetchData();
    }, []);

    // --- 2. AJOUTER / SUPPRIMER UNE CATÉGORIE ---
    const handleAddCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCategoryName.trim()) return;
        setIsLoading(true);

        try {
            // Création d'un ID textuel (ex: "Plats Chauds" devient "plats-chauds")
            const categoryId = newCategoryName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');

            // On envoie label, subtitle (vide mais requis), et l'id
            const { error } = await supabase.from('categories').insert([{
                id: categoryId,
                label: newCategoryName.trim(),
                subtitle: '', // Requis par votre base de données (not null)
                sort_order: 0
            }]);

            if (error) throw error;
            setNewCategoryName('');
            await fetchData();
        } catch (error) {
            console.error("Erreur ajout catégorie:", error);
            alert("Erreur lors de l'ajout de la catégorie.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteCategory = async (id: string) => {
        if (!window.confirm('Voulez-vous vraiment supprimer cette catégorie ?')) return;
        try {
            const { error } = await supabase.from('categories').delete().eq('id', id);
            if (error) throw error;
            setCategories(categories.filter(c => c.id !== id));
        } catch (error) {
            console.error("Erreur de suppression :", error);
            alert("Impossible de supprimer. Cette catégorie est peut-être déjà utilisée par des plats.");
        }
    };

    // --- 3. AJOUTER / SUPPRIMER UN TAG ---
    const handleAddTag = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTagName.trim()) return;
        setIsLoading(true);

        try {
            const { error } = await supabase.from('tags').insert([{ name: newTagName.trim() }]);
            if (error) throw error;
            setNewTagName('');
            await fetchData();
        } catch (error) {
            console.error("Erreur ajout tag:", error);
            alert("Erreur lors de l'ajout du tag.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteTag = async (id: string) => {
        if (!window.confirm('Voulez-vous vraiment supprimer ce tag ?')) return;
        try {
            const { error } = await supabase.from('tags').delete().eq('id', id);
            if (error) throw error;
            setTags(tags.filter(t => t.id !== id));
        } catch (error) {
            console.error("Erreur de suppression :", error);
            alert("Impossible de supprimer. Ce tag est peut-être déjà utilisé.");
        }
    };

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">

            {/* --- HEADER AVEC BOUTON RETOUR --- */}
            <div className="flex items-center gap-4">
                {/* Remplacez "/admin" par le chemin exact de votre tableau de bord si nécessaire */}
                <Link
                    to="/admin"
                    className="p-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-zinc-700 transition-all"
                    title="Retour au Dashboard"
                >
                    <ArrowLeft size={20} weight="bold" />
                </Link>
                <div>
                    <h1 className="text-3xl font-serif text-gray-900 dark:text-white tracking-wide">
                        Gestion des Filtres
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Ajoutez ou supprimez vos catégories et vos étiquettes (tags).
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* --- BLOC CATÉGORIES --- */}
                <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm transition-colors duration-300">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gold/10 text-gold rounded-xl">
                            <FoldersIcon size={24} weight="duotone" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Catégories</h2>
                    </div>

                    <form onSubmit={handleAddCategory} className="flex gap-2 mb-6">
                        <input
                            type="text"
                            required
                            placeholder="Nouvelle catégorie (ex: Desserts)"
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            className="flex-1 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl p-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:border-gold outline-none transition-all"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !newCategoryName.trim()}
                            className="bg-gold hover:bg-yellow-500 text-black px-4 py-3 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <PlusIcon size={18} weight="bold" />
                            <span className="hidden sm:inline">Ajouter</span>
                        </button>
                    </form>

                    <div className="space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
                        {categories.map((cat) => (
                            <div key={cat.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-zinc-950/50 border border-gray-100 dark:border-zinc-800/80 rounded-xl group hover:border-gold/30 dark:hover:border-gold/30 transition-all duration-300">
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                                    {cat.label} {/* On utilise la vraie colonne 'label' de votre base */}
                                </span>

                                <button
                                    onClick={() => handleDeleteCategory(cat.id)}
                                    className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-300 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10"
                                    title="Supprimer cette catégorie"
                                >
                                    <TrashIcon size={18} />
                                </button>
                            </div>
                        ))}
                        {categories.length === 0 && (
                            <p className="text-sm text-center text-gray-400 italic py-8 bg-gray-50 dark:bg-zinc-950/50 rounded-xl border border-dashed border-gray-200 dark:border-zinc-800">
                                Aucune catégorie pour le moment.
                            </p>
                        )}
                    </div>
                </div>

                {/* --- BLOC TAGS --- */}
                <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm transition-colors duration-300">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gold/10 text-gold rounded-xl">
                            <TagIcon size={24} weight="duotone" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Étiquettes (Tags)</h2>
                    </div>

                    <form onSubmit={handleAddTag} className="flex gap-2 mb-6">
                        <input
                            type="text"
                            required
                            placeholder="Nouveau tag (ex: Végétarien)"
                            value={newTagName}
                            onChange={(e) => setNewTagName(e.target.value)}
                            className="flex-1 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl p-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:border-gold outline-none transition-all"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !newTagName.trim()}
                            className="bg-gold hover:bg-yellow-500 text-black px-4 py-3 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <PlusIcon size={18} weight="bold" />
                            <span className="hidden sm:inline">Ajouter</span>
                        </button>
                    </form>

                    <div className="space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
                        {tags.map((tag) => (
                            <div key={tag.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-zinc-950/50 border border-gray-100 dark:border-zinc-800/80 rounded-xl group hover:border-gold/30 dark:hover:border-gold/30 transition-all duration-300">
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                                    {tag.name}
                                </span>

                                <button
                                    onClick={() => handleDeleteTag(tag.id)}
                                    className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-300 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10"
                                    title="Supprimer ce tag"
                                >
                                    <TrashIcon size={18} />
                                </button>
                            </div>
                        ))}
                        {tags.length === 0 && (
                            <p className="text-sm text-center text-gray-400 italic py-8 bg-gray-50 dark:bg-zinc-950/50 rounded-xl border border-dashed border-gray-200 dark:border-zinc-800">
                                Aucun tag pour le moment.
                            </p>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}