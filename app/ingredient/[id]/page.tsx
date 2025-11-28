import { getIngredientById, getAllIngredientIds, getRelatedIngredients } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import IngredientCard from '@/components/IngredientCard';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const ids = getAllIngredientIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const ingredient = getIngredientById(id);

  if (!ingredient) {
    return {
      title: 'Ingredient Not Found',
    };
  }

  return {
    title: `${ingredient.name} - Everything You Need to Know | B2B Ingredients Guide`,
    description: `${ingredient.description.short} Get specifications, pricing, certifications (${ingredient.certifications.slice(0, 3).join(', ')}), and supplier information. Request quote now!`,
    keywords: `${ingredient.name}, ${ingredient.type}, ${ingredient.categories.join(', ')}, ${ingredient.certifications.join(', ')}, B2B ingredients`,
    openGraph: {
      title: `${ingredient.name} - Complete B2B Ingredient Guide`,
      description: ingredient.description.short,
      type: 'article',
    },
  };
}

export default async function IngredientPage({ params }: Props) {
  const { id } = await params;
  const ingredient = getIngredientById(id);

  if (!ingredient) {
    notFound();
  }

  const relatedIngredients = getRelatedIngredients(id, 3);

  // Schema.org JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: ingredient.name,
    description: ingredient.description.full,
    brand: {
      '@type': 'Brand',
      name: ingredient.brand || ingredient.supplier.name,
    },
    manufacturer: {
      '@type': 'Organization',
      name: ingredient.supplier.company,
      address: {
        '@type': 'PostalAddress',
        addressCountry: ingredient.supplier.country,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: ingredient.supplier.contact.phone,
        email: ingredient.supplier.contact.email,
        contactType: 'sales',
      },
    },
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      price: ingredient.commercial_information.price_range,
      priceCurrency: 'USD',
    },
  };

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <div className="bg-gray-100 border-b">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <nav className="flex text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/search" className="hover:text-primary">Ingredients</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium truncate">{ingredient.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Image */}
            <div>
              <div className="bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl overflow-hidden h-96 flex items-center justify-center">
                {ingredient.images && ingredient.images.length > 0 ? (
                  <img
                    src={ingredient.images[0]}
                    alt={ingredient.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <svg className="w-32 h-32 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                  </svg>
                )}
              </div>
            </div>

            {/* Right Column - Info */}
            <div>
              <div className="mb-4">
                <span className="text-sm text-primary font-semibold uppercase tracking-wide">{ingredient.type}</span>
                <h1 className="text-4xl font-bold text-dark mt-2 mb-4">{ingredient.name}</h1>
                {ingredient.brand && (
                  <p className="text-xl text-gray-600 mb-4">by {ingredient.brand}</p>
                )}
              </div>

              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {ingredient.description.short}
              </p>

              {/* Certifications */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Certifications</h3>
                <div className="flex flex-wrap gap-2">
                  {ingredient.certifications.map((cert, idx) => {
                    const certLower = cert.toLowerCase();
                    let badgeClass = 'badge-certified';
                    if (certLower.includes('organic')) badgeClass = 'badge-organic';
                    else if (certLower.includes('kosher')) badgeClass = 'badge-kosher';
                    else if (certLower.includes('halal')) badgeClass = 'badge-halal';
                    else if (certLower.includes('vegan')) badgeClass = 'badge-vegan';
                    else if (certLower.includes('gmp') || certLower.includes('gras')) badgeClass = 'badge-gmp';

                    return (
                      <span key={idx} className={`badge ${badgeClass}`}>
                        {cert}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold text-dark mb-4">Quick Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Supplier:</span>
                    <span className="font-semibold text-dark">{ingredient.supplier.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Origin:</span>
                    <span className="font-semibold text-dark">{ingredient.supplier.country}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">MOQ:</span>
                    <span className="font-semibold text-dark">{ingredient.commercial_information.minimum_order_quantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lead Time:</span>
                    <span className="font-semibold text-dark">{ingredient.commercial_information.lead_time}</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4">
                <button className="flex-1 px-6 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-blue-900 transition">
                  Request Quote
                </button>
                <button className="px-6 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-blue-50 transition">
                  Contact Supplier
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Description */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-dark mb-6">Product Description</h2>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
              {ingredient.description.full}
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-dark mb-6">Specifications</h2>
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(ingredient.specifications).map(([key, value]) => {
                  if (typeof value === 'object' && value !== null) {
                    return (
                      <div key={key} className="col-span-2">
                        <h4 className="font-semibold text-gray-900 mb-2 capitalize">
                          {key.replace(/_/g, ' ')}
                        </h4>
                        <div className="pl-4 space-y-1">
                          {Object.entries(value).map(([subKey, subValue]) => (
                            <div key={subKey} className="flex justify-between">
                              <span className="text-gray-600 capitalize">{subKey.replace(/_/g, ' ')}:</span>
                              <span className="font-medium text-dark">{String(subValue)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={key} className="flex justify-between">
                      <span className="text-gray-600 capitalize">{key.replace(/_/g, ' ')}:</span>
                      <span className="font-semibold text-dark">{String(value)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-dark mb-6">Applications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ingredient.applications.map((app, idx) => (
                <div key={idx} className="flex items-start space-x-3 bg-white p-4 rounded-lg">
                  <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{app}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Ingredients */}
      {relatedIngredients.length > 0 && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-dark mb-8">Related Ingredients</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedIngredients.map((related) => (
                <IngredientCard key={related.id} ingredient={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
