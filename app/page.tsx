import { getAllIngredients, getAllCategories, getAllCertifications } from '@/lib/data';
import IngredientCard from '@/components/IngredientCard';
import Link from 'next/link';

export const metadata = {
  title: 'Best B2B Ingredients & Raw Materials | IngredientsHub - 26+ Premium Suppliers',
  description: 'Discover 26+ premium B2B ingredients including organic materials, probiotics, vitamins, minerals & specialty ingredients. Verified global suppliers with ISO, GMP, Kosher, Halal certifications. Request quotes now!',
  keywords: 'B2B ingredients marketplace, raw materials suppliers, organic ingredients, probiotics, vitamins, minerals, branded ingredients, dietary supplements, nutraceuticals, food ingredients',
  openGraph: {
    title: 'Best B2B Ingredients & Raw Materials Marketplace - 26+ Premium Suppliers',
    description: 'Source quality ingredients from verified global suppliers. Complete documentation, certifications, and competitive pricing.',
  },
};

export default function HomePage() {
  const ingredients = getAllIngredients();
  const categories = getAllCategories();
  const certifications = getAllCertifications();

  // Featured ingredients (first 6)
  const featuredIngredients = ingredients.slice(0, 6);

  // Popular certifications (top 6)
  const popularCertifications = certifications.slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="hero-gradient text-white py-16 md:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Source Quality Ingredients<br />for Your Products
            </h1>
            <p className="text-lg md:text-xl mb-10 text-blue-100">
              Connect with verified suppliers of branded ingredients, organic materials, probiotics, and specialty raw materials. Professional B2B marketplace trusted by manufacturers worldwide.
            </p>

            {/* Search Bar */}
            <div className="search-bar-advanced bg-white rounded-xl p-2 max-w-3xl mx-auto">
              <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1">
                  <Link href="/search" className="block">
                    <input
                      type="text"
                      placeholder="Search ingredients, materials, or suppliers..."
                      className="w-full px-4 py-3 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </Link>
                </div>
                <Link
                  href="/search"
                  className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-900 transition flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                  <span>Search</span>
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="stat-number text-white">{ingredients.length}+</div>
                <div className="text-blue-200 text-sm mt-1">Premium Ingredients</div>
              </div>
              <div className="text-center">
                <div className="stat-number text-white">{categories.length}+</div>
                <div className="text-blue-200 text-sm mt-1">Categories</div>
              </div>
              <div className="text-center">
                <div className="stat-number text-white">{certifications.length}+</div>
                <div className="text-blue-200 text-sm mt-1">Certifications</div>
              </div>
              <div className="text-center">
                <div className="stat-number text-white">50+</div>
                <div className="text-blue-200 text-sm mt-1">Countries Served</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Filters */}
      <section className="bg-white border-b border-gray-200 py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center space-x-3 overflow-x-auto pb-2">
            <span className="text-sm font-medium text-gray-600 whitespace-nowrap">Quick Filters:</span>
            {popularCertifications.map((cert) => (
              <Link
                key={cert}
                href={`/certification/${cert.toLowerCase().replace(/\s+/g, '-')}`}
                className="filter-chip px-4 py-2 rounded-full border border-gray-300 text-sm font-medium whitespace-nowrap hover:bg-blue-50"
              >
                {cert}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Ingredients */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-2">Featured Ingredients</h2>
              <p className="text-gray-600">Premium ingredients from verified suppliers</p>
            </div>
            <Link
              href="/search"
              className="hidden md:block px-6 py-3 text-primary border border-primary rounded-lg font-medium hover:bg-blue-50 transition"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredIngredients.map((ingredient) => (
              <IngredientCard key={ingredient.id} ingredient={ingredient} />
            ))}
          </div>

          <div className="text-center mt-10 md:hidden">
            <Link
              href="/search"
              className="px-6 py-3 text-primary border border-primary rounded-lg font-medium hover:bg-blue-50 transition inline-block"
            >
              View All Ingredients →
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Browse by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive range of ingredients and raw materials organized by category
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.slice(0, 8).map((category, idx) => {
              const colors = [
                'from-green-50 to-emerald-50 border-green-200 bg-green-500',
                'from-blue-50 to-indigo-50 border-blue-200 bg-blue-500',
                'from-purple-50 to-pink-50 border-purple-200 bg-purple-500',
                'from-amber-50 to-orange-50 border-amber-200 bg-amber-500',
                'from-red-50 to-rose-50 border-red-200 bg-red-500',
                'from-teal-50 to-cyan-50 border-teal-200 bg-teal-500',
                'from-indigo-50 to-blue-50 border-indigo-200 bg-indigo-500',
                'from-slate-50 to-gray-50 border-slate-200 bg-slate-500',
              ];
              const colorClass = colors[idx % colors.length];
              const [gradientClass, iconBgClass] = colorClass.split(' bg-');

              return (
                <Link
                  key={category}
                  href={`/category/${category.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`bg-gradient-to-br ${gradientClass} rounded-xl p-6 border hover:shadow-lg transition cursor-pointer`}
                >
                  <div className={`category-icon bg-${iconBgClass} text-white mb-4`}>
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-2">{category}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-500">Explore →</span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/categories"
              className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-900 transition inline-block"
            >
              View All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Find Your Ingredients?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join thousands of manufacturers sourcing quality ingredients through our platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/search"
                className="px-8 py-4 bg-white text-primary rounded-lg font-semibold text-lg hover:bg-gray-100 transition"
              >
                Browse All Ingredients
              </Link>
              <button className="px-8 py-4 bg-secondary text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition border border-white border-opacity-30">
                Become a Supplier
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
