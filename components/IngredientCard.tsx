import Link from 'next/link';
import { Ingredient } from '@/lib/types';

interface IngredientCardProps {
  ingredient: Ingredient;
}

export default function IngredientCard({ ingredient }: IngredientCardProps) {
  // Determine badge color based on certification type
  const getBadgeClass = (cert: string) => {
    const certLower = cert.toLowerCase();
    if (certLower.includes('organic')) return 'badge-organic';
    if (certLower.includes('kosher')) return 'badge-kosher';
    if (certLower.includes('halal')) return 'badge-halal';
    if (certLower.includes('vegan')) return 'badge-vegan';
    if (certLower.includes('gmp') || certLower.includes('gras')) return 'badge-gmp';
    if (certLower.includes('non-gmo')) return 'badge-non-gmo';
    return 'badge-certified';
  };

  return (
    <div className="ingredient-card card-hover">
      <div className="h-48 bg-gradient-to-br from-blue-400 to-indigo-600 relative overflow-hidden">
        {ingredient.images && ingredient.images.length > 0 ? (
          <img
            src={ingredient.images[0]}
            alt={ingredient.name}
            className="w-full h-full object-cover opacity-90"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-24 h-24 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
            </svg>
          </div>
        )}
        {ingredient.certifications.length > 0 && (
          <div className="absolute top-4 right-4">
            <span className={`badge ${getBadgeClass(ingredient.certifications[0])}`}>
              {ingredient.certifications[0]}
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-dark mb-1 line-clamp-1">{ingredient.name}</h3>
            <p className="text-sm text-gray-500">{ingredient.supplier.name}</p>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {ingredient.description.short}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {ingredient.certifications.slice(0, 3).map((cert, idx) => (
            <span key={idx} className={`badge ${getBadgeClass(cert)}`}>
              {cert.length > 15 ? cert.substring(0, 15) + '...' : cert}
            </span>
          ))}
        </div>

        <div className="border-t pt-4 mb-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Type:</span>
              <span className="font-semibold text-dark ml-1 block truncate">{ingredient.type}</span>
            </div>
            <div>
              <span className="text-gray-500">Origin:</span>
              <span className="font-semibold text-dark ml-1 block truncate">{ingredient.supplier.country}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Link
            href={`/ingredient/${ingredient.id}`}
            className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-blue-900 transition text-sm text-center"
          >
            View Details
          </Link>
          <button className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition text-sm">
            Quote
          </button>
        </div>
      </div>
    </div>
  );
}
