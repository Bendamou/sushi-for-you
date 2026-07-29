import { supabase } from '../lib/supabase';

/**
 * Téléverse un fichier image dans le bucket Supabase 'menu-images'
 * et retourne son URL publique.
 */
export const uploadProductImage = async (file: File): Promise<string | null> => {
    try {
        // 1. Générer un nom de fichier unique (ex: 1712345678-sushi.png)
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
        const filePath = `dishes/${fileName}`;

        // 2. Téléverser le fichier dans Supabase Storage
        const { error: uploadError } = await supabase.storage
            .from('menu-images')
            .upload(filePath, file, {
                cacheControl: '31536000',
                upsert: false,
            });

        if (uploadError) {
            console.error('Erreur téléversement:', uploadError.message);
            return null;
        }

        // 3. Obtenir l'URL publique
        const { data } = supabase.storage
            .from('menu-images')
            .getPublicUrl(filePath);

        return data.publicUrl;
    } catch (error) {
        console.error('Erreur inattendue:', error);
        return null;
    }
};