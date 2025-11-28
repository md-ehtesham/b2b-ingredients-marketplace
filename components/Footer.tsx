import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark text-gray-300 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                </svg>
              </div>
              <div className="text-xl font-bold text-white">IngredientsHub</div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              The leading B2B marketplace for quality ingredients and raw materials. Connecting suppliers and manufacturers worldwide.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Popular Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/category/vitamins" className="hover:text-primary transition">Vitamins & Minerals</Link></li>
              <li><Link href="/category/probiotics" className="hover:text-primary transition">Probiotics</Link></li>
              <li><Link href="/category/organic-ingredients" className="hover:text-primary transition">Organic Ingredients</Link></li>
              <li><Link href="/category/sports-nutrition" className="hover:text-primary transition">Sports Nutrition</Link></li>
              <li><Link href="/category/dietary-supplements" className="hover:text-primary transition">Dietary Supplements</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/categories" className="hover:text-primary transition">All Categories</Link></li>
              <li><Link href="/certifications" className="hover:text-primary transition">Certifications</Link></li>
              <li><Link href="/search" className="hover:text-primary transition">Search Ingredients</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-primary transition">Sitemap</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span className="text-gray-400">info@ingredientshub.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              &copy; 2025 IngredientsHub. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-primary transition">Privacy Policy</Link>
              <Link href="#" className="text-gray-400 hover:text-primary transition">Terms of Service</Link>
              <Link href="/sitemap.xml" className="text-gray-400 hover:text-primary transition">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
