import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary">404</h1>
          <h2 className="text-3xl font-bold text-dark mt-4 mb-2">Page Not Found</h2>
          <p className="text-gray-600">
            Sorry, we couldn&apos;t find the page you&apos;re looking for.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="block px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-blue-900 transition"
          >
            Go to Homepage
          </Link>
          <Link
            href="/search"
            className="block px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Search Ingredients
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 text-sm">
          <Link href="/categories" className="text-gray-600 hover:text-primary transition">
            Browse Categories
          </Link>
          <Link href="/certifications" className="text-gray-600 hover:text-primary transition">
            View Certifications
          </Link>
        </div>
      </div>
    </div>
  );
}
