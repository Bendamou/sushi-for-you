import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dish, DishTag } from '../hooks/useMenu';
import { uploadProductImage } from '../utils/uploadImage';
import { supabase } from '../lib/supabase';

import {
    UploadSimpleIcon,
    LinkSimpleIcon,
    XIcon,
    ImageIcon,
    CheckIcon
} from '@phosphor-icons/react';

interface DishModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (productData: Dish) => Promise<void> | void;
    productToEdit?: Dish | null;
}

interface SupabaseFilterItem {
    id: string;
    name?: string;
    nom?: string;
    title?: string;
    label?: string;
    slug?: string;
    value?: string;
    code?: string;
}

export default function DishModal({ isOpen, onClose, onSubmit, productToEdit }: DishModalProps) {
    const { t } = useTranslation();

    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        description: '',
        ingredients: '',
    });

    const [selectedTags, setSelectedTags] = useState<DishTag[]>([]);
    const [imageMode, setImageMode] = useState<'upload' | 'url'>('upload');
    const [imageUrl, setImageUrl] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const [categories, setCategories] = useState<SupabaseFilterItem[]>([]);
    const [tags, setTags] = useState<SupabaseFilterItem[]>([]);

    // Réinitialisation / Synchronisation lors de l'ouverture du modal
    useEffect(() => {
        if (!isOpen) return;

        if (productToEdit) {
            setFormData({
                name: productToEdit.name || '',
                category: productToEdit.category || '',
                price: productToEdit.price ? productToEdit.price.toString() : '',
                description: productToEdit.description || '',
                ingredients: productToEdit.ingredients ? productToEdit.ingredients.join(', ') : '',
            });
            setSelectedTags(productToEdit.tags || []);
            setImageUrl(productToEdit.image || '');
            setImageMode(productToEdit.image ? 'url' : 'upload');
            setImagePreview(null);
            setImageFile(null);
        } else {
            setFormData({
                name: '',
                category: '',
                price: '',
                description: '',
                ingredients: '',
            });
            setSelectedTags([]);
            setImageUrl('');
            setImageMode('upload');
            setImagePreview(null);
            setImageFile(null);
        }

        const fetchFilters = async () => {
            const { data: catData } = await supabase.from('categories').select('*');
            if (catData) setCategories(catData);

            const { data: tagData } = await supabase.from('tags').select('*');
            if (tagData) setTags(tagData);
        };

        fetchFilters();
    }, [isOpen, productToEdit]);

    if (!isOpen) return null;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert('Le fichier est trop grand (max 5 MB)');
                return;
            }
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleClearFile = () => {
        setImageFile(null);
        setImagePreview(null);
    };

    const toggleTag = (tagToToggle: DishTag) => {
        setSelectedTags(prev => {
            const exists = prev.some(
                t => String(t).trim().toLowerCase() === String(tagToToggle).trim().toLowerCase()
            );
            if (exists) {
                return prev.filter(
                    t => String(t).trim().toLowerCase() !== String(tagToToggle).trim().toLowerCase()
                );
            } else {
                return [...prev, tagToToggle];
            }
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (!formData.category) {
                alert('Veuillez sélectionner une catégorie existante.');
                setIsLoading(false);
                return;
            }

            let finalImageUrl = imageUrl;

            if (imageMode === 'upload') {
                if (imageFile) {
                    const uploadedUrl = await uploadProductImage(imageFile);
                    if (!uploadedUrl) {
                        alert("Erreur lors de l'envoi de l'image.");
                        setIsLoading(false);
                        return;
                    }
                    finalImageUrl = uploadedUrl;
                } else if (!productToEdit) {
                    alert('Veuillez sélectionner une image.');
                    setIsLoading(false);
                    return;
                }
            }

            const ingredientsArray = formData.ingredients
                .split(',')
                .map(i => i.trim())
                .filter(i => i.length > 0);

            await onSubmit({
                id: productToEdit?.id,
                name: formData.name,
                category: formData.category,
                price: parseFloat(formData.price),
                image: finalImageUrl,
                description: formData.description,
                tags: selectedTags,
                ingredients: ingredientsArray,
            });

            onClose();
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300" onClick={onClose}></div>

            <div className="relative w-full max-w-xl bg-white dark:bg-zinc-900 shadow-2xl border border-gray-200 dark:border-zinc-800 text-start rounded-3xl overflow-hidden z-10 transition-colors duration-300 transform-gpu isolate animate-in fade-in zoom-in-95">
                <div className="max-h-[calc(100dvh-2.5rem)] sm:max-h-[85dvh] overflow-y-auto custom-scrollbar p-5 sm:p-8 overscroll-contain">

                    <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-gray-100 dark:border-zinc-800/80 mb-5 sm:mb-6 transition-colors">
                        <div>
                            <h3 className="text-2xl sm:text-3xl font-serif text-gray-900 dark:text-white tracking-wide transition-colors">
                                {productToEdit ? t('edit_dish') : t('add_dish')}
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 transition-colors">
                                Remplissez les détails du plat ci-dessous
                            </p>
                        </div>
                        <button type="button" onClick={onClose} className="p-2 sm:p-2.5 rounded-full text-gray-500 dark:text-gray-400 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-all active:scale-95">
                            <XIcon size={18} weight="bold" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                        {/* Nom */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 transition-colors">
                                {t('name')}
                            </label>
                            <input
                                required
                                placeholder="Ex: Sushi Saumon Flambé"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl p-3.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:border-gold outline-none transition-all"
                            />
                        </div>

                        {/* Prix */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 transition-colors">
                                {t('price')} (dh)
                            </label>
                            <input
                                required
                                type="number"
                                step="0.1"
                                placeholder="0.00"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl p-3.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:border-gold outline-none transition-all"
                            />
                        </div>

                        {/* Catégories */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 transition-colors">
                                {t('category')}
                            </label>
                            <div className="flex flex-wrap gap-2 items-center">
                                {categories.length === 0 ? (
                                    <span className="text-xs text-gray-400 italic">Aucune catégorie disponible</span>
                                ) : (
                                    categories.map((cat) => {
                                        const categoryName = cat.name || cat.nom || cat.title || cat.label || "Catégorie";
                                        const categoryVal = cat.id || categoryName;

                                        const isSelected =
                                            formData.category === categoryVal ||
                                            String(formData.category).trim().toLowerCase() === String(categoryName).trim().toLowerCase();

                                        return (
                                            <button
                                                type="button"
                                                key={cat.id}
                                                onClick={() => setFormData({ ...formData, category: categoryVal })}
                                                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
                                                    isSelected
                                                        ? 'bg-gold/10 border-gold text-gold shadow-sm scale-105'
                                                        : 'bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-zinc-700'
                                                }`}
                                            >
                                                {categoryName}
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        </div>

                        {/* Tags */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 transition-colors">
                                Étiquettes (Tags)
                            </label>
                            <div className="flex flex-wrap gap-2 items-center">
                                {tags.length === 0 ? (
                                    <span className="text-xs text-gray-400 italic">Aucun tag disponible</span>
                                ) : (
                                    tags.map((tag) => {
                                        const tagName = tag.name || tag.nom || tag.title || tag.label || "Tag";
                                        // Priorité aux valeurs textuelles compatibles ENUM avant l'ID UUID
                                        const tagValue = tag.slug || tag.value || tag.code || tag.name || tag.nom || tag.id;

                                        const isSelected = selectedTags.some(
                                            (selected) => String(selected).trim().toLowerCase() === String(tagValue).trim().toLowerCase()
                                        );

                                        return (
                                            <button
                                                type="button"
                                                key={tag.id}
                                                onClick={() => toggleTag(tagValue as DishTag)}
                                                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border ${
                                                    isSelected
                                                        ? 'bg-zinc-900 dark:bg-white border-zinc-900 dark:border-white text-white dark:text-zinc-900 shadow-sm scale-105'
                                                        : 'bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-zinc-700'
                                                }`}
                                            >
                                                {isSelected && <CheckIcon weight="bold" size={12} />}
                                                {tagName}
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        </div>

                        {/* Ingrédients */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 transition-colors">
                                Ingrédients <span className="text-gray-400 font-normal lowercase">(séparés par des virgules)</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Ex: Saumon, Riz vinaigré, Algue Nori"
                                value={formData.ingredients}
                                onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl p-3.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:border-gold outline-none transition-all"
                            />
                        </div>

                        {/* Bloc Image */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 transition-colors">
                                {t('image')}
                            </label>
                            <div className="inline-flex p-1 bg-gray-100 dark:bg-zinc-950 rounded-xl mb-3 border border-gray-200 dark:border-zinc-800 transition-colors">
                                <button type="button" onClick={() => setImageMode('upload')} className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all ${imageMode === 'upload' ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}>
                                    <UploadSimpleIcon size={16} /> Fichier
                                </button>
                                <button type="button" onClick={() => setImageMode('url')} className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all ${imageMode === 'url' ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}>
                                    <LinkSimpleIcon size={16} /> URL
                                </button>
                            </div>

                            {imageMode === 'upload' && (
                                <div>
                                    {!imagePreview ? (
                                        <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-gray-300 dark:border-zinc-700 rounded-2xl cursor-pointer hover:border-gold dark:hover:border-gold transition-colors bg-gray-50 dark:bg-zinc-950 hover:bg-gold/5 dark:hover:bg-gold/5 group">
                                            <ImageIcon size={32} className="text-gray-400 group-hover:text-gold transition-colors mb-2" />
                                            <span className="text-xs text-gray-600 dark:text-gray-300 font-medium transition-colors">Cliquez pour téléverser une image</span>
                                            <span className="text-[10px] text-gray-400 mt-1">PNG, JPG, WEBP jusqu'à 5 MB</span>
                                            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                                        </label>
                                    ) : (
                                        <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-gray-200 dark:border-zinc-800 shadow-sm group">
                                            <img src={imagePreview} alt="Aperçu" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                                <button type="button" onClick={handleClearFile} className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-transform hover:scale-110 shadow-lg">
                                                    <XIcon size={20} weight="bold" />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {imageMode === 'url' && (
                                <input
                                    type="url"
                                    placeholder="https://exemple.com/image.jpg"
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl p-3.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:border-gold outline-none transition-all"
                                />
                            )}
                        </div>

                        {/* Bouton Soumettre */}
                        <div className="pt-4 border-t border-gray-100 dark:border-zinc-800/80">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gold hover:bg-yellow-500 text-black font-bold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {isLoading ? (
                                    <>Chargement...</>
                                ) : (
                                    <>{productToEdit ? 'Enregistrer les modifications' : 'Ajouter le plat'}</>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}