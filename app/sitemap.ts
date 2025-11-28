import { MetadataRoute } from 'next';
import { getAllIngredients, getAllCategories, getAllCertifications, slugify } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ingredientshub.com';

  // Get all data
  const ingredients = getAllIngredients();
  const categories = getAllCategories();
  const certifications = getAllCertifications();

  // Homepage
  const homepage = {
    url: baseUrl,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 1,
  };

  // Individual ingredient pages
  const ingredientPages = ingredients.map((ingredient) => ({
    url: `${baseUrl}/ingredient/${ingredient.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Category pages
  const categoryPages = categories.map((category) => ({
    url: `${baseUrl}/category/${slugify(category)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Certification pages
  const certificationPages = certifications.map((cert) => ({
    url: `${baseUrl}/certification/${slugify(cert)}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Static pages
  const staticPages = [
    {
      url: `${baseUrl}/categories`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/certifications`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
  ];

  return [
    homepage,
    ...staticPages,
    ...ingredientPages,
    ...categoryPages,
    ...certificationPages,
  ];
}
