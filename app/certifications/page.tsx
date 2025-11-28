import { getAllCertifications, getIngredientsByCertification, slugify } from '@/lib/data';
import Link from 'next/link';

export const metadata = {
  title: 'All Certifications | Certified B2B Ingredients - IngredientsHub',
  description: 'Browse ingredients by certification: Organic, Kosher, Halal, GMP, ISO, GRAS, Non-GMO, Vegan and more. Find certified ingredients from verified suppliers.',
  keywords: 'certified ingredients, organic certified, kosher certified, halal certified, GMP certified, ISO certified, GRAS, non-GMO ingredients',
};

export default function CertificationsPage() {
  const certifications = getAllCertifications();

  const certificationData = certifications.map((cert) => ({
    name: cert,
    slug: slugify(cert),
    count: getIngredientsByCertification(cert).length,
  }));

  // Determine badge style
  const getBadgeClass = (cert: string) => {
    const certLower = cert.toLowerCase();
    if (certLower.includes('organic')) return 'from-green-50 to-emerald-50 border-green-200 text-green-700';
    if (certLower.includes('kosher')) return 'from-yellow-50 to-amber-50 border-yellow-200 text-yellow-800';
    if (certLower.includes('halal')) return 'from-pink-50 to-rose-50 border-pink-200 text-pink-700';
    if (certLower.includes('vegan')) return 'from-emerald-50 to-teal-50 border-emerald-200 text-emerald-700';
    if (certLower.includes('gmp') || certLower.includes('iso')) return 'from-indigo-50 to-blue-50 border-indigo-200 text-indigo-700';
    if (certLower.includes('non-gmo')) return 'from-green-50 to-lime-50 border-green-200 text-green-700';
    return 'from-blue-50 to-cyan-50 border-blue-200 text-blue-700';
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Ingredient Certifications
            </h1>
            <p className="text-xl text-emerald-100">
              Browse {certifications.length} certifications for premium B2B ingredients. All certified products include complete compliance documentation.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-8">All Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificationData.map((cert) => (
              <Link
                key={cert.slug}
                href={`/certification/${cert.slug}`}
                className={`bg-gradient-to-br ${getBadgeClass(cert.name)} rounded-xl p-6 border hover:shadow-lg transition group`}
              >
                <div className="flex items-center justify-between mb-3">
                  <svg className="w-8 h-8 text-current" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-dark mb-2 group-hover:text-primary transition">
                  {cert.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {cert.count} ingredient{cert.count !== 1 ? 's' : ''}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-dark mb-6">Why Certifications Matter</h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                Product certifications provide assurance that ingredients meet specific standards for quality, safety, and regulatory compliance. Whether you need organic certification for natural products, Kosher or Halal for religious dietary requirements, or GMP/ISO for pharmaceutical-grade quality, we offer comprehensive documentation for all certified ingredients.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
