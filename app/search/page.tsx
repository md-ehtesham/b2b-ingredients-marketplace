import { getAllIngredients, getAllCategories, getAllCertifications } from '@/lib/data';
import SearchClient from '@/components/SearchClient';

export const metadata = {
  title: 'Search B2B Ingredients - Find Quality Raw Materials | IngredientsHub',
  description: 'Search and filter premium B2B ingredients by category, certification, supplier, and more. Compare specifications and request quotes from verified global manufacturers.',
  keywords: 'search ingredients, B2B ingredients, raw materials search, ingredient suppliers, organic ingredients, probiotics, vitamins',
};

export default function SearchPage() {
  const ingredients = getAllIngredients();
  const categories = getAllCategories();
  const certifications = getAllCertifications();

  return (
    <SearchClient
      initialIngredients={ingredients}
      categories={categories}
      certifications={certifications}
    />
  );
}
