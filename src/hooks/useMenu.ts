import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export type DishTag = string;

export interface Dish {
  id?: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  image: string;
  tags?: DishTag[];
  ingredients?: string[];
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  sort_order?: number;
}

export function useMenu() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMenu = useCallback(async () => {
    setLoading(true);

    try {
      const [dishesResponse, categoriesResponse] = await Promise.all([
        supabase.from('dishes').select('*'),
        supabase
            .from('categories')
            .select('*')
            .order('sort_order', { ascending: true }),
      ]);

      if (dishesResponse.error) {
        throw dishesResponse.error;
      }

      if (categoriesResponse.error) {
        throw categoriesResponse.error;
      }

      setDishes(dishesResponse.data ?? []);
      setCategories(categoriesResponse.data ?? []);
    } catch (error: unknown) {
      console.error('Erreur lors du chargement du menu :', error);

      // On indique à TypeScript la structure possible de l'erreur Supabase
      const err = error as { code?: string; message?: string; status?: number };

      // DÉTECTION DU JETON EXPIRÉ
      if (err?.code === 'PGRST303' || err?.message?.includes('JWT') || err?.status === 401) {
        console.warn("Jeton expiré détecté. Nettoyage en cours...");

        await supabase.auth.signOut();

        if (window.location.pathname.includes('/admin')) {
          alert("Votre session a expiré. Veuillez vous reconnecter.");
          window.location.href = '/admin/login';
        } else {
          window.location.reload();
        }
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  const addProduct = async (product: Dish) => {
    setLoading(true);

    try {
      const { data, error } = await supabase
          .from('dishes')
          .insert(product)
          .select()
          .single();

      if (error) {
        throw error;
      }

      await fetchMenu();

      return data;
    } catch (error) {
      console.error("Erreur lors de l'ajout du produit :", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (
      id: string,
      product: Partial<Dish>
  ) => {
    setLoading(true);

    try {
      const { data, error } = await supabase
          .from('dishes')
          .update(product)
          .eq('id', id)
          .select()
          .single();

      if (error) {
        throw error;
      }

      await fetchMenu();

      return data;
    } catch (error) {
      console.error('Erreur lors de la modification du produit :', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id: string) => {
    setLoading(true);

    try {
      const { error } = await supabase
          .from('dishes')
          .delete()
          .eq('id', id);

      if (error) {
        throw error;
      }

      await fetchMenu();
    } catch (error) {
      console.error('Erreur lors de la suppression du produit :', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    dishes,
    categories,
    loading,
    fetchMenu,
    addProduct,
    updateProduct,
    deleteProduct,
    menuData: dishes,
  };
}