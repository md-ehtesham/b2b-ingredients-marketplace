import { getAllCertifications, getIngredientsByCertification, slugify } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import IngredientCard from '@/components/IngredientCard';
import Link from 'next/link';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const certifications = getAllCertifications();
  return certifications.map((cert) => ({
    slug: slugify(cert),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const certifications = getAllCertifications();
  const certification = certifications.find((cert) => slugify(cert) === slug);

  if (!certification) {
    return { title: 'Certification Not Found' };
  }

  const ingredients = getIngredientsByCertification(certification);
  const count = ingredients.length;

  return {
    title: `Top ${certification} Certified Ingredients - ${count} Options | IngredientsHub`,
    description: `${count} premium ${certification}-certified B2B ingredients from verified suppliers. Compare specifications, documentation, and request competitive quotes from global manufacturers.`,
    keywords: `${certification} certified ingredients, ${certification} certification, ${certification} suppliers, B2B ${certification}`,
    openGraph: {
      title: `Top ${certification} Certified Ingredients - ${count} Options`,
      description: `${count} verified ${certification}-certified ingredients with complete documentation`,
      type: 'website',
    },
  };
}

export default async function CertificationPage({ params }: Props) {
  const { slug } = await params;
  const certifications = getAllCertifications();
  const certification = certifications.find((cert) => slugify(cert) === slug);

  if (!certification) {
    notFound();
  }

  const ingredients = getIngredientsByCertification(certification);

  return (
    <>
      {/* Breadcrumbs */}
      <div className="bg-gray-100 border-b">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <nav className="flex text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/certifications" className="hover:text-primary">Certifications</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">{certification}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
              <span className="text-sm font-semibold">Certification</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {certification} Certified Ingredients
            </h1>
            <p className="text-xl text-emerald-100 mb-6">
              Discover {ingredients.length} premium ingredients with {certification} certification from verified global suppliers. All products include complete compliance documentation.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <div className="text-3xl font-bold">{ingredients.length}</div>
                <div className="text-sm text-emerald-100">Certified Products</div>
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
              All {certification} Certified Ingredients ({ingredients.length})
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
              <p className="text-gray-600">No ingredients found with this certification.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-emerald-600 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Need Help Finding Certified Ingredients?</h2>
            <p className="text-xl text-emerald-100 mb-8">
              Our team can help you source ingredients with specific certifications
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/certifications"
                className="px-8 py-4 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                View All Certifications
              </Link>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
