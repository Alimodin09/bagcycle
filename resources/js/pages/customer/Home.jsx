import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import { getProducts } from '../../services/productService';

export default function Home() {
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [featuredError, setFeaturedError] = useState('');
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    async function loadFeaturedProducts() {
      setLoadingFeatured(true);
      setFeaturedError('');

      try {
        const response = await getProducts();
        const products = response?.data || [];

        const newestFirst = [...products].sort((a, b) => {
          const aTime = new Date(a?.created_at || 0).getTime();
          const bTime = new Date(b?.created_at || 0).getTime();
          return bTime - aTime;
        });

        setFeaturedProducts(newestFirst.slice(0, 4));
      } catch (error) {
        setFeaturedError(error?.response?.data?.message || 'Unable to load featured products right now.');
        setFeaturedProducts([]);
      } finally {
        setLoadingFeatured(false);
      }
    }

    loadFeaturedProducts();
  }, []);

  const features = [
    {
      title: 'Quality Products',
      subtitle: 'Verified second-hand bags',
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M12 3l7.5 4.2v9.6L12 21l-7.5-4.2V7.2L12 3z" />
        </svg>
      ),
    },
    {
      title: 'Easy Returns',
      subtitle: '7-day return policy',
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h11a4 4 0 110 8H9" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 6L3 10l4 4" />
        </svg>
      ),
    },
    {
      title: 'Secure Payment',
      subtitle: 'Multiple payment options',
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18v10H3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 11h18" />
        </svg>
      ),
    },
    {
      title: 'Fast Delivery',
      subtitle: 'Quick and reliable shipping',
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h11v9H3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 9h4l3 3v3h-7" />
          <circle cx="7" cy="18" r="1.5" />
          <circle cx="18" cy="18" r="1.5" />
        </svg>
      ),
    },
  ];

  const categories = [
    {
      name: 'Tote',
      image:
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80',
    },
    {
      name: 'Backpack',
      image:
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80',
    },
    {
      name: 'Sling',
      image:
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=80',
    },
    {
      name: 'Handbag',
      image:
        'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=80',
    },
  ];

  const featuredCards = useMemo(() => {
    return featuredProducts.map((product) => {
      const rating =
        Number(product?.average_rating) ||
        Number(product?.avg_rating) ||
        Number(product?.rating) ||
        0;

      const reviewCount = Number(product?.reviews_count) || Number(product?.total_reviews) || 0;

      return {
        id: product?.product_id,
        name: product?.product_name || 'Bag Item',
        category: product?.category?.category_name || product?.category_name || 'Bag',
        condition: product?.bag_condition || 'Good',
        price: Number(product?.price || 0),
        stock: Number(product?.stock || 0),
        image:
          product?.image_url ||
          product?.image ||
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
        rating,
        reviewCount,
      };
    });
  }, [featuredProducts]);

  const conditionTone = (condition) => {
    if (condition === 'Excellent') return 'bg-emerald-100 text-emerald-700';
    if (condition === 'Fair') return 'bg-amber-100 text-amber-700';
    return 'bg-stone-200 text-stone-700';
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <Navbar />

      <section className="pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="mb-5 inline-flex items-center rounded-full bg-amber-100 px-4 py-1 text-sm font-medium text-amber-900">
                Sustainable Fashion Marketplace
              </p>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-stone-900 sm:text-5xl lg:text-6xl">
                Sustainable Style,
                <br />
                Affordable Bags
              </h1>
              <p className="mb-8 max-w-xl text-lg text-stone-600">
                Discover quality pre-loved bags at unbeatable prices. Shop sustainably and elevate your everyday style.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center rounded-xl bg-amber-900 px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-amber-950"
                >
                  Shop Now
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center rounded-xl border border-stone-300 bg-white px-7 py-3 font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-100"
                >
                  Browse Collection
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-amber-200/50 via-stone-200/40 to-emerald-200/30 blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1590739225287-bd31519780c3?auto=format&fit=crop&w=1200&q=80"
                alt="Featured premium bag"
                className="relative h-[420px] w-full rounded-[2rem] object-cover shadow-xl sm:h-[520px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-2xl bg-stone-50 p-5">
                <div className="mt-1 rounded-xl bg-white p-3 text-amber-900 shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-stone-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-stone-600">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-3xl font-bold text-stone-900">Shop by Category</h2>
            <Link to="/shop" className="text-sm font-semibold text-amber-900 hover:text-amber-800">
              Browse All
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to="/shop"
                className="group relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4">
                  <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-3xl font-bold text-stone-900">Featured Products</h2>
            <Link
              to="/shop"
              className="inline-flex items-center text-sm font-semibold text-amber-900 transition hover:text-amber-800"
            >
              View All
            </Link>
          </div>

          {loadingFeatured && (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-stone-600">
              Loading featured products...
            </div>
          )}

          {!loadingFeatured && featuredError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700">
              {featuredError}
            </div>
          )}

          {!loadingFeatured && !featuredError && featuredCards.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredCards.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <img src={product.image} alt={product.name} className="h-60 w-full object-cover" />

                  <div className="p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm text-stone-600">{product.category}</span>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${conditionTone(product.condition)}`}>
                        {product.condition}
                      </span>
                    </div>

                    <h3 className="line-clamp-2 text-xl font-semibold text-stone-900">{product.name}</h3>

                    <div className="mt-2 flex items-center gap-1 text-sm text-stone-600">
                      <span className="text-amber-500">*</span>
                      <span>{product.rating.toFixed(1)}</span>
                      <span>({product.reviewCount} reviews)</span>
                    </div>

                    <div className="mt-3 flex items-end justify-between">
                      <p className="text-3xl font-bold text-stone-900">${product.price.toFixed(2)}</p>
                      <p className="text-sm text-stone-600">{product.stock} in stock</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {!loadingFeatured && !featuredError && featuredCards.length === 0 && (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-stone-600">
              No featured products available yet.
            </div>
          )}
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-gradient-to-r from-amber-900 via-stone-700 to-emerald-800 px-6 py-16 text-center text-white shadow-xl sm:px-10">
          <h2 className="mb-4 text-3xl font-bold sm:text-5xl">Start Your Sustainable Shopping Journey</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-stone-100">
            Join thousands of happy customers who choose quality, savings, and sustainability.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center rounded-xl bg-white px-8 py-3 text-base font-semibold text-stone-900 transition hover:bg-stone-100"
          >
            Explore Collection
          </Link>
        </div>
      </section>

      <div className="bg-stone-900">
        <Footer />
      </div>
    </div>
  );
}
