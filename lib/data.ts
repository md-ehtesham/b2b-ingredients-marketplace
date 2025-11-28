import fs from 'fs';
import path from 'path';
import { Ingredient } from './types';

const dataDirectory = path.join(process.cwd(), 'public', 'data');

// Cache for ingredients data
let ingredientsCache: Ingredient[] | null = null;

export function getAllIngredients(): Ingredient[] {
  if (ingredientsCache) {
    return ingredientsCache;
  }

  const fileNames = fs.readdirSync(dataDirectory);
  const ingredients: Ingredient[] = fileNames
    .filter(fileName => fileName.endsWith('.json'))
    .map(fileName => {
      const filePath = path.join(dataDirectory, fileName);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(fileContents) as Ingredient;
    });

  ingredientsCache = ingredients;
  return ingredients;
}

export function getIngredientById(id: string): Ingredient | undefined {
  const ingredients = getAllIngredients();
  return ingredients.find(ingredient => ingredient.id === id);
}

export function getAllCategories(): string[] {
  const ingredients = getAllIngredients();
  const categoriesSet = new Set<string>();

  ingredients.forEach(ingredient => {
    ingredient.categories.forEach(category => {
      categoriesSet.add(category);
    });
  });

  return Array.from(categoriesSet).sort();
}

export function getIngredientsByCategory(category: string): Ingredient[] {
  const ingredients = getAllIngredients();
  return ingredients.filter(ingredient =>
    ingredient.categories.some(cat =>
      cat.toLowerCase() === category.toLowerCase()
    )
  );
}

export function getAllCertifications(): string[] {
  const ingredients = getAllIngredients();
  const certificationsSet = new Set<string>();

  ingredients.forEach(ingredient => {
    ingredient.certifications.forEach(cert => {
      certificationsSet.add(cert);
    });
  });

  return Array.from(certificationsSet).sort();
}

export function getIngredientsByCertification(certification: string): Ingredient[] {
  const ingredients = getAllIngredients();
  return ingredients.filter(ingredient =>
    ingredient.certifications.some(cert =>
      cert.toLowerCase().includes(certification.toLowerCase()) ||
      certification.toLowerCase().includes(cert.toLowerCase())
    )
  );
}

export function getAllTypes(): string[] {
  const ingredients = getAllIngredients();
  const typesSet = new Set<string>();

  ingredients.forEach(ingredient => {
    typesSet.add(ingredient.type);
  });

  return Array.from(typesSet).sort();
}

export function getIngredientsByType(type: string): Ingredient[] {
  const ingredients = getAllIngredients();
  return ingredients.filter(ingredient =>
    ingredient.type.toLowerCase() === type.toLowerCase()
  );
}

export function getAllSupplierCountries(): string[] {
  const ingredients = getAllIngredients();
  const countriesSet = new Set<string>();

  ingredients.forEach(ingredient => {
    countriesSet.add(ingredient.supplier.country);
  });

  return Array.from(countriesSet).sort();
}

export function getIngredientsByCountry(country: string): Ingredient[] {
  const ingredients = getAllIngredients();
  return ingredients.filter(ingredient =>
    ingredient.supplier.country.toLowerCase().includes(country.toLowerCase())
  );
}

export function searchIngredients(query: string): Ingredient[] {
  const ingredients = getAllIngredients();
  const lowerQuery = query.toLowerCase();

  return ingredients.filter(ingredient =>
    ingredient.name.toLowerCase().includes(lowerQuery) ||
    ingredient.description.short.toLowerCase().includes(lowerQuery) ||
    ingredient.description.full.toLowerCase().includes(lowerQuery) ||
    (ingredient.brand && ingredient.brand.toLowerCase().includes(lowerQuery)) ||
    ingredient.categories.some(cat => cat.toLowerCase().includes(lowerQuery)) ||
    ingredient.type.toLowerCase().includes(lowerQuery)
  );
}

export function getRelatedIngredients(ingredientId: string, limit: number = 3): Ingredient[] {
  const ingredient = getIngredientById(ingredientId);
  if (!ingredient) return [];

  const allIngredients = getAllIngredients();

  // Find ingredients with overlapping categories
  const related = allIngredients
    .filter(ing => ing.id !== ingredientId)
    .map(ing => {
      const commonCategories = ing.categories.filter(cat =>
        ingredient.categories.includes(cat)
      );
      return { ingredient: ing, score: commonCategories.length };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.ingredient);

  return related;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export function getAllIngredientIds(): string[] {
  const ingredients = getAllIngredients();
  return ingredients.map(ing => ing.id);
}
