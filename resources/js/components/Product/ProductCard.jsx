import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const price = Number(product?.price || 0);
  const stock = Number(product?.stock || 0);
  const rating = Number(product?.average_rating || product?.avg_rating || product?.rating || 0);
  const reviewCount = Number(product?.reviews_count || product?.total_reviews || 0);

  const imageUrl =
    product?.image_url ||
    product?.image ||
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80';

  const categoryName = product?.category?.category_name || product?.category_name || 'Bag';
  const condition = product?.bag_condition || 'Good';

  const conditionTone = () => {
    if (condition === 'Excellent') return 'bg-emerald-100 text-emerald-700';
    if (condition === 'Fair') return 'bg-amber-100 text-amber-700';
    return 'bg-stone-200 text-stone-700';
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/product/${product?.product_id}`} className="block">
        <img
          src={imageUrl}
          alt={product?.product_name || 'Bag product'}
          className="h-64 w-full object-cover"
        />
      </Link>

      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-sm text-stone-600">{categoryName}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${conditionTone()}`}>
            {condition}
          </span>
        </div>

        <Link to={`/product/${product?.product_id}`}>
          <h3 className="line-clamp-2 text-xl font-semibold text-stone-900 transition hover:text-amber-900">
            {product?.product_name || 'Bag Product'}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1 text-sm text-stone-600">
          <span className="text-amber-500">*</span>
          <span>{rating.toFixed(1)}</span>
          <span>({reviewCount} reviews)</span>
        </div>

        <div className="mt-3 flex items-end justify-between">
          <p className="text-3xl font-bold text-stone-900">${price.toFixed(2)}</p>
          <p className={`text-sm font-medium ${stock > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
            {stock > 0 ? `${stock} in stock` : 'Out of stock'}
          </p>
        </div>

        <Link
          to={`/product/${product?.product_id}`}
          className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
