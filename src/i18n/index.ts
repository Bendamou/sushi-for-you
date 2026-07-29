import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      "admin": "Administration",
      "back_menu": "Retour au Menu",
      "art_japonais": "L'art culinaire japonais",
      "essence_gout": "L'Essence du \n Goût",
      "desc_hero": "Découvrez une sélection méticuleuse de sushis gastronomiques, préparés avec les ingrédients les plus nobles.",
      "discover": "Découvrir la carte",
      "our_menu": "Notre Menu",
      "all": "Tous",
      "empty_category": "Aucun plat dans cette catégorie.",
      "dashboard": "Tableau de Bord",
      "manage_menu": "Gérez votre carte et vos produits.",
      "add_dish": "Ajouter un plat",
      "edit_dish": "Modifier le plat",
      "image": "Image",
      "name": "Nom du plat",
      "category": "Catégorie",
      "price": "Prix",
      "actions": "Actions",
      "cancel": "Annuler",
      "save": "Sauvegarder",
      "desc_detail": "Description détaillée",
      "image_url": "URL de l'image",
      "ingredients_warning": "* Les ingrédients peuvent varier selon les arrivages du jour.",
      "confirm_delete": "Êtes-vous sûr de vouloir supprimer ce plat ?"
    }
  },
  ar: {
    translation: {
      "admin": "الإدارة",
      "back_menu": "العودة للقائمة",
      "art_japonais": "فن الطهي الياباني",
      "essence_gout": "جوهر \n المذاق",
      "desc_hero": "اكتشف تشكيلة دقيقة من السوشي الفاخر، المحضر بأجود المكونات.",
      "discover": "اكتشف القائمة",
      "our_menu": "قائمتنا",
      "all": "الكل",
      "empty_category": "لا توجد أطباق في هذه الفئة.",
      "dashboard": "لوحة القيادة",
      "manage_menu": "إدارة القائمة والمنتجات الخاصة بك.",
      "add_dish": "إضافة طبق",
      "edit_dish": "تعديل الطبق",
      "image": "صورة",
      "name": "اسم الطبق",
      "category": "الفئة",
      "price": "السعر",
      "actions": "إجراءات",
      "cancel": "إلغاء",
      "save": "حفظ",
      "desc_detail": "وصف مفصل",
      "image_url": "رابط الصورة",
      "ingredients_warning": "* قد تختلف المكونات حسب توفرها اليومي.",
      "confirm_delete": "هل أنت متأكد أنك تريد حذف هذا الطبق؟"
    }
  }
};

i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: "fr",
      fallbackLng: "fr",
      interpolation: { escapeValue: false }
    })
    .catch((error) => {
      // On attrape l'erreur et on l'affiche proprement dans la console
      console.error("Erreur lors de l'initialisation de i18next :", error);
    });
