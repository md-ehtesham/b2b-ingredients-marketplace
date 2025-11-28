'use client';

import { useState, useEffect } from 'react';
import { Ingredient } from '@/lib/types';
import IngredientCard from '@/components/IngredientCard';

interface SearchClientProps {
  initialIngredients: Ingredient[];
  categories: string[];
  certifications: string[];
}

export default function SearchClient({ initialIngredients, categories, certifications }: SearchClientProps) {
  const [ingredients] = useState<Ingredient[]>(initialIngredients);
  const [filteredIngredients, setFilteredIngredients] = useState<Ingredient[]>(initialIngredients);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedCertification, setSelectedCertification] = useState<string>('');

  useEffect(() => {
    let results = [...ingredients];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        (ing) =>
          ing.name.toLowerCase().includes(query) ||
          ing.description.short.toLowerCase().includes(query) ||
          ing.description.full.toLowerCase().includes(query) ||
          (ing.brand && ing.brand.toLowerCase().includes(query)) ||
          ing.type.toLowerCase().includes(query) ||
          ing.supplier.name.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory) {
      results = results.filter((ing) =>
        ing.categories.some((cat) => cat === selectedCategory)
      );
    }

    // Filter by certification
    if (selectedCertification) {
      results = results.filter((ing) =>
        ing.certifications.some((cert) =>
          cert.toLowerCase().includes(selectedCertification.toLowerCase())
        )
      );
    }

    setFilteredIngredients(results);
  }, [searchQuery, selectedCategory, selectedCertification, ingredients]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedCertification('');
  };

  return (
    <>
      {/* Hero / Search Bar */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Search Ingredients</h1>
            <p className="text-xl text-blue-100 mb-8">
              Search and filter from {ingredients.length} premium B2B ingredients
            </p>

            {/* Search Input */}
            <div className="bg-white rounded-xl p-2 shadow-xl">
              <div className="flex items-center">
                <svg className="w-6 h-6 text-gray-400 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                <input
                  type="text"
                  placeholder="Search by name, brand, supplier, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-4 text-gray-800 text-lg focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="px-4 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-1/4">
              <div className="bg-white rounded-xl p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-dark">Filters</h2>
                  {(selectedCategory || selectedCertification || searchQuery) && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-primary hover:text-blue-900 font-medium"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Certification Filter */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Certification</h3>
                  <select
                    value={selectedCertification}
                    onChange={(e) => setSelectedCertification(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">All Certifications</option>
                    {certifications.map((cert) => (
                      <option key={cert} value={cert}>
                        {cert}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Active Filters */}
                {(selectedCategory || selectedCertification) && (
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Active Filters:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCategory && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                          {selectedCategory}
                          <button
                            onClick={() => setSelectedCategory('')}
                            className="hover:text-blue-900"
                          >
                            ×
                          </button>
                        </span>
                      )}
                      {selectedCertification && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                          {selectedCertification}
                          <button
                            onClick={() => setSelectedCertification('')}
                            className="hover:text-green-900"
                          >
                            ×
                          </button>
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </aside>

            {/* Results */}
            <main className="lg:w-3/4">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-dark">
                  {filteredIngredients.length} Ingredient{filteredIngredients.length !== 1 ? 's' : ''} Found
                </h2>
              </div>

              {filteredIngredients.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredIngredients.map((ingredient) => (
                    <IngredientCard key={ingredient.id} ingredient={ingredient} />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-xl p-12 text-center">
                  <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No ingredients found</h3>
                  <p className="text-gray-600 mb-6">
                    Try adjusting your filters or search query
                  </p>
                  <button
                    onClick={clearFilters}
                    className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-900 transition"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
    </>
  );
}
