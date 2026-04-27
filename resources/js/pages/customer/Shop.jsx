import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import ProductCard from '../../components/Product/ProductCard';
import { getProducts, getCategories } from '../../services/productService';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isNewArrivals = searchParams.get('sort') === 'new';

  const loadCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data || []);
    } catch {
      setCategories([]);
    }
  };

  const loadProducts = async ({ categoryValue = selectedCategory } = {}) => {
    setLoading(true);
    setError('');

    try {
      const params = {};

      if (categoryValue !== 'all') {
        params.category_id = categoryValue;
      }

      const response = await getProducts(params);
      setProducts(response.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load products. Please try again.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
    loadProducts({ categoryValue: 'all' });
  }, []);

  const displayedProducts = useMemo(() => {
    let list = [...products];

    if (isNewArrivals) {
      list.sort((a, b) => {
        const aTime = new Date(a?.created_at || 0).getTime();
        const bTime = new Date(b?.created_at || 0).getTime();
        return bTime - aTime;
      });
    }

    if (search.trim()) {
      const query = search.trim().toLowerCase();
      list = list.filter((item) => {
        const name = String(item?.product_name || '').toLowerCase();
        const brand = String(item?.brand || '').toLowerCase();
        return name.includes(query) || brand.includes(query);
      });
    }

    if (selectedCondition !== 'all') {
      list = list.filter((item) => String(item?.bag_condition || '').toLowerCase() === selectedCondition.toLowerCase());
    }

    if (selectedPriceRange !== 'all') {
      list = list.filter((item) => {
        const price = Number(item?.price || 0);

        if (selectedPriceRange === 'under50') {
          return price < 50;
        }

        if (selectedPriceRange === '50to100') {
          return price >= 50 && price <= 100;
        }

        return price > 100;
      });
    }

    return list;
  }, [products, isNewArrivals, search, selectedCondition, selectedPriceRange]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    loadProducts({ categoryValue: category });
  };

  const handleClearFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setSelectedCondition('all');
    setSelectedPriceRange('all');
    loadProducts({ categoryValue: 'all' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <Navbar />

      <section className="bg-stone-50 pt-10 pb-8 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-bold tracking-tight text-stone-900">Shop All Bags</h1>
            {isNewArrivals && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                New Arrivals
              </span>
            )}
          </div>
          <p className="mt-3 text-stone-600">
            {loading ? 'Loading products...' : `Showing ${displayedProducts.length} products`}
          </p>

          <div className="relative mt-8">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-stone-500">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-4.35-4.35m1.6-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search by product name or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-stone-300 bg-white py-3.5 pl-12 pr-4 text-stone-900 shadow-sm outline-none transition focus:border-amber-900"
            />
          </div>
        </div>
      </section>

      <section className="flex-1 pb-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <aside className="lg:col-span-3">
            <div className="space-y-5 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 text-2xl font-semibold text-stone-900">Category</h3>
                <div className="space-y-3">
                  <label className="flex cursor-pointer items-center gap-3 text-stone-700">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === 'all'}
                      onChange={() => handleCategoryChange('all')}
                      className="h-4 w-4 accent-amber-900"
                    />
                    <span>All</span>
                  </label>

                  {categories.map((category) => (
                    <label key={category.category_id} className="flex cursor-pointer items-center gap-3 text-stone-700">
                      <input
                        type="radio"
                        name="category"
                        checked={String(selectedCategory) === String(category.category_id)}
                        onChange={() => handleCategoryChange(String(category.category_id))}
                        className="h-4 w-4 accent-amber-900"
                      />
                      <span>{category.category_name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 text-2xl font-semibold text-stone-900">Condition</h3>
                <div className="space-y-3">
                  {['all', 'Excellent', 'Good', 'Fair'].map((condition) => (
                    <label key={condition} className="flex cursor-pointer items-center gap-3 text-stone-700">
                      <input
                        type="radio"
                        name="condition"
                        checked={selectedCondition === condition}
                        onChange={() => setSelectedCondition(condition)}
                        className="h-4 w-4 accent-amber-900"
                      />
                      <span>{condition}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 text-2xl font-semibold text-stone-900">Price Range</h3>
                <div className="space-y-3">
                  <label className="flex cursor-pointer items-center gap-3 text-stone-700">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={selectedPriceRange === 'all'}
                      onChange={() => setSelectedPriceRange('all')}
                      className="h-4 w-4 accent-amber-900"
                    />
                    <span>All</span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 text-stone-700">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={selectedPriceRange === 'under50'}
                      onChange={() => setSelectedPriceRange('under50')}
                      className="h-4 w-4 accent-amber-900"
                    />
                    <span>Under $50</span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 text-stone-700">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={selectedPriceRange === '50to100'}
                      onChange={() => setSelectedPriceRange('50to100')}
                      className="h-4 w-4 accent-amber-900"
                    />
                    <span>$50 - $100</span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 text-stone-700">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={selectedPriceRange === 'over100'}
                      onChange={() => setSelectedPriceRange('over100')}
                      className="h-4 w-4 accent-amber-900"
                    />
                    <span>Over $100</span>
                  </label>
                </div>
              </div>

              <button
                onClick={handleClearFilters}
                className="w-full rounded-xl border border-stone-300 bg-white py-3 font-semibold text-stone-700 transition hover:bg-stone-100"
              >
                Clear All Filters
              </button>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {loading && (
              <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-stone-600 shadow-sm">
                Loading products...
              </div>
            )}

            {!loading && error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-10 text-center shadow-sm">
                <p className="text-red-700">{error}</p>
                <button
                  onClick={() => loadProducts({ categoryValue: selectedCategory })}
                  className="mt-4 inline-flex rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700"
                >
                  Try Again
                </button>
              </div>
            )}

            {!loading && !error && displayedProducts.length > 0 && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.product_id} product={product} />
                ))}
              </div>
            )}

            {!loading && !error && displayedProducts.length === 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center shadow-sm">
                <h3 className="text-xl font-semibold text-stone-900">No products match your filters</h3>
                <p className="mt-2 text-stone-600">Try adjusting your search or clearing the active filters.</p>
                <button
                  onClick={handleClearFilters}
                  className="mt-5 inline-flex rounded-lg bg-amber-900 px-5 py-2.5 font-semibold text-white transition hover:bg-amber-950"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
