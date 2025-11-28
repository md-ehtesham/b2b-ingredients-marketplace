import { getAllCategories, getIngredientsByCategory } from '@/lib/data';
import Link from 'next/link';
import { slugify } from '@/lib/data';

export const metadata = {
  title: 'All Ingredient Categories | B2B Raw Materials Marketplace - IngredientsHub',
  description: 'Browse all ingredient categories including vitamins, minerals, probiotics, organic materials, sports nutrition, and more. Find the perfect ingredients for your B2B needs.',
  keywords: 'ingredient categories, B2B ingredients, raw materials categories, vitamins, minerals, probiotics, organic ingredients',
};

export default function CategoriesPage() {
  const categories = getAllCategories();

  const categoryData = categories.map((category) => ({
    name: category,
    slug: slugify(category),
    count: getIngredientsByCategory(category).length,
  }));

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Ingredient Categories
            </h1>
            <p className="text-xl text-blue-100">
              Browse {categories.length} categories of premium B2B ingredients from verified global suppliers
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryData.map((category, idx) => {
              const colors = [
                'from-green-50 to-emerald-50 border-green-200 text-green-700',
                'from-blue-50 to-indigo-50 border-blue-200 text-blue-700',
                'from-purple-50 to-pink-50 border-purple-200 text-purple-700',
                'from-amber-50 to-orange-50 border-amber-200 text-amber-700',
                'from-red-50 to-rose-50 border-red-200 text-red-700',
                'from-teal-50 to-cyan-50 border-teal-200 text-teal-700',
                'from-indigo-50 to-blue-50 border-indigo-200 text-indigo-700',
                'from-slate-50 to-gray-50 border-slate-200 text-slate-700',
              ];
              const colorClass = colors[idx % colors.length];

              return (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className={`bg-gradient-to-br ${colorClass} rounded-xl p-8 border hover:shadow-lg transition group`}
                >
                  <h3 className="text-2xl font-bold text-dark mb-2 group-hover:text-primary transition">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {category.count} ingredient{category.count !== 1 ? 's' : ''} available
                  </p>
                  <div className="flex items-center text-primary font-medium">
                    Explore →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
