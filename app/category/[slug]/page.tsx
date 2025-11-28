import { getAllCategories, getIngredientsByCategory, slugify } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import IngredientCard from '@/components/IngredientCard';
import Link from 'next/link';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    slug: slugify(category),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categories = getAllCategories();
  const category = categories.find((cat) => slugify(cat) === slug);

  if (!category) {
    return { title: 'Category Not Found' };
  }

  const ingredients = getIngredientsByCategory(category);
  const count = ingredients.length;

  return {
    title: `Best ${category} Ingredients - Top ${count} for B2B Sourcing | IngredientsHub`,
    description: `Discover ${count} premium ${category} ingredients from verified global suppliers. Compare specifications, certifications, and pricing. Request quotes from leading manufacturers.`,
    keywords: `${category}, B2B ${category}, ${category} suppliers, ${category} ingredients, buy ${category}`,
    openGraph: {
      title: `Best ${category} Ingredients - Top ${count} for B2B Sourcing`,
      description: `${count} verified ${category} ingredients with complete documentation and certifications`,
      type: 'website',
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const categories = getAllCategories();
  const category = categories.find((cat) => slugify(cat) === slug);

  if (!category) {
    notFound();
  }

  const ingredients = getIngredientsByCategory(category);

  return (
    <>
      {/* Breadcrumbs */}
      <div className="bg-gray-100 border-b">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <nav className="flex text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/categories" className="hover:text-primary">Categories</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">{category}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Best {category} Ingredients
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Discover {ingredients.length} premium {category.toLowerCase()} ingredients from verified global suppliers. Compare specifications, certifications, and request competitive quotes.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <div className="text-3xl font-bold">{ingredients.length}</div>
                <div className="text-sm text-blue-100">Ingredients Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-dark">
              All {category} Ingredients ({ingredients.length})
            </h2>
          </div>

          {ingredients.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ingredients.map((ingredient) => (
                <IngredientCard key={ingredient.id} ingredient={ingredient} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">No ingredients found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-primary rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Can&apos;t Find What You&apos;re Looking For?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact our team to discuss your specific ingredient requirements
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/search"
                className="px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Search All Ingredients
              </Link>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
