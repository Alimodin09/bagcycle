import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import ProductCard from '../../components/Product/ProductCard';
import { getProductById, getProducts } from '../../services/productService';
import { createReview, deleteReview, getReviewsByProduct, updateReview } from '../../services/reviewService';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, updateQuantity, cartItems } = useCart();
  const { user, isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState('');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewDeleting, setReviewDeleting] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');

  const productImages = useMemo(() => {
    if (!product) return [];

    const imageList = [];

    if (product.image_url) {
      imageList.push(product.image_url);
    }

    if (Array.isArray(product.images) && product.images.length > 0) {
      product.images.forEach((img) => {
        if (img && !imageList.includes(img)) {
          imageList.push(img);
        }
      });
    }

    if (imageList.length === 0) {
      imageList.push('https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80');
    }

    return imageList;
  }, [product]);

  const activeImage = productImages[activeImageIndex] || productImages[0];

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0);
    return total / reviews.length;
  }, [reviews]);

  const currentUserReview = useMemo(() => {
    return reviews.find((review) => String(review.user_id) === String(user?.id));
  }, [reviews, user?.id]);

  const price = Number(product?.price || 0);
  const stockCount = Number(product?.stock || 0);

  useEffect(() => {
    async function loadPageData() {
      setLoading(true);
      setError('');
      setReviewsLoading(true);
      setReviewsError('');
      setReviewMessage('');
      setActiveImageIndex(0);

      try {
        const productResponse = await getProductById(id);
        const productData = productResponse?.data;
        setProduct(productData);

        if (productData?.category_id) {
          const relatedResponse = await getProducts({ category_id: productData.category_id });
          const related = (relatedResponse?.data || []).filter(
            (item) => String(item.product_id) !== String(productData.product_id)
          );
          setRelatedProducts(related.slice(0, 4));
        } else {
          setRelatedProducts([]);
        }
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load product details.');
        setProduct(null);
        setRelatedProducts([]);
      }

      try {
        const reviewsResponse = await getReviewsByProduct(id);
        const reviewList = reviewsResponse?.data || [];
        setReviews(reviewList);

        const myReview = reviewList.find((review) => String(review.user_id) === String(user?.id));
        setReviewForm({
          rating: myReview?.rating || 5,
          comment: myReview?.comment || '',
        });
      } catch (err) {
        setReviewsError(err?.response?.data?.message || 'Failed to load reviews.');
        setReviews([]);
      } finally {
        setLoading(false);
        setReviewsLoading(false);
      }
    }

    loadPageData();
  }, [id, user?.id]);

  const refreshReviews = async () => {
    const response = await getReviewsByProduct(id);
    const reviewList = response?.data || [];
    setReviews(reviewList);

    const myReview = reviewList.find((review) => String(review.user_id) === String(user?.id));
    setReviewForm({
      rating: myReview?.rating || 5,
      comment: myReview?.comment || '',
    });
  };

  const handleAddToCart = () => {
    if (!product || stockCount < 1) return;

    addToCart(product);

    if (quantity > 1) {
      const existing = cartItems.find((item) => item.product_id === product.product_id);
      const existingQty = existing ? Number(existing.quantity) : 0;
      updateQuantity(product.product_id, existingQty + quantity);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const handleReviewSubmit = async (event) => {
    event.preventDefault();

    if (!isAuthenticated) {
      setReviewMessage('Please log in to leave a review.');
      return;
    }

    setReviewSubmitting(true);
    setReviewMessage('');

    try {
      const payload = {
        product_id: product.product_id,
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment,
      };

      if (currentUserReview) {
        await updateReview(currentUserReview.review_id, payload);
        setReviewMessage('Review updated successfully.');
      } else {
        await createReview(payload);
        setReviewMessage('Review submitted successfully.');
      }

      await refreshReviews();
    } catch (err) {
      setReviewMessage(err?.response?.data?.message || 'Failed to save review.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  const handleReviewDelete = async () => {
    if (!currentUserReview) return;

    setReviewDeleting(true);
    setReviewMessage('');

    try {
      await deleteReview(currentUserReview.review_id);
      await refreshReviews();
      setReviewMessage('Review deleted successfully.');
    } catch (err) {
      setReviewMessage(err?.response?.data?.message || 'Failed to delete review.');
    } finally {
      setReviewDeleting(false);
    }
  };

  const renderStars = (value, size = 'w-5 h-5') => (
    <div className="flex items-center gap-0.5 text-amber-500">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`${size} ${star <= Math.round(value) ? 'fill-current' : 'fill-stone-300'}`}
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
    </div>
  );

  const conditionTone = (condition) => {
    if (condition === 'Excellent') return 'bg-emerald-100 text-emerald-700';
    if (condition === 'Fair') return 'bg-amber-100 text-amber-700';
    return 'bg-stone-200 text-stone-700';
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-stone-50">
        <Navbar />
        <section className="flex flex-1 items-center justify-center">
          <p className="text-lg text-stone-600">Loading product...</p>
        </section>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col bg-stone-50">
        <Navbar />
        <section className="flex flex-1 items-center justify-center px-4">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="text-red-700">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-stone-50">
        <Navbar />
        <section className="flex flex-1 items-center justify-center">
          <p className="text-lg text-stone-600">Product not found.</p>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <Navbar />

      <main className="flex-1">
        <section className="py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link to="/shop" className="inline-flex items-center text-stone-600 transition hover:text-amber-900">
              <span className="mr-2">←</span>
              Back to Shop
            </Link>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
                  <img
                    src={activeImage}
                    alt={product.product_name}
                    className="h-[420px] w-full object-cover sm:h-[520px]"
                  />
                </div>

                {productImages.length > 1 && (
                  <div className="grid grid-cols-4 gap-3">
                    {productImages.map((img, index) => (
                      <button
                        key={img + index}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        className={`overflow-hidden rounded-xl border-2 transition ${
                          activeImageIndex === index
                            ? 'border-amber-900 shadow-sm'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <img src={img} alt={`Product thumbnail ${index + 1}`} className="h-20 w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
                <p className="text-sm font-medium uppercase tracking-wide text-stone-500">
                  {product.category?.category_name || product.category_name || 'Bag'}
                </p>

                <h1 className="mt-2 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl">
                  {product.product_name}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {renderStars(averageRating)}
                  <span className="text-sm text-stone-600">
                    {averageRating.toFixed(1)} ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${conditionTone(product.bag_condition)}`}>
                    {product.bag_condition || 'Good'}
                  </span>
                </div>

                <p className="mt-6 text-4xl font-bold text-stone-900">${price.toFixed(2)}</p>

                <p className={`mt-2 text-sm font-medium ${stockCount > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                  {stockCount > 0 ? `${stockCount} in stock` : 'Out of stock'}
                </p>

                <p className="mt-5 text-stone-600">
                  {product.summary || product.description || 'A premium pre-loved bag selected for quality and style.'}
                </p>

                <div className="mt-6">
                  <label className="mb-2 block text-sm font-semibold text-stone-700">Quantity</label>
                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center overflow-hidden rounded-xl border border-stone-300">
                      <button
                        type="button"
                        onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                        className="px-4 py-2 text-lg text-stone-700 transition hover:bg-stone-100"
                      >
                        -
                      </button>
                      <span className="min-w-12 text-center font-semibold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity((prev) => Math.min(stockCount || 1, prev + 1))}
                        className="px-4 py-2 text-lg text-stone-700 transition hover:bg-stone-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    onClick={handleAddToCart}
                    disabled={stockCount < 1}
                    className="rounded-xl bg-amber-900 px-5 py-3 font-semibold text-white transition hover:bg-amber-950 disabled:cursor-not-allowed disabled:bg-stone-400"
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={handleBuyNow}
                    disabled={stockCount < 1}
                    className="rounded-xl border border-stone-300 bg-white px-5 py-3 font-semibold text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400"
                  >
                    Buy Now
                  </button>
                </div>

                <div className="mt-6 rounded-2xl bg-stone-100 p-4 text-sm text-stone-700">
                  <p>Authenticity checked by BagCycle team</p>
                  <p className="mt-1">Secure checkout and protected payments</p>
                  <p className="mt-1">Carefully packed and shipped with tracking</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-stone-900">Product Information</h2>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">Description</h3>
                  <p className="mt-2 text-stone-700">
                    {product.description || 'No additional description provided for this item.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl bg-stone-50 p-4">
                    <p className="text-stone-500">Material</p>
                    <p className="mt-1 font-semibold text-stone-900">{product.material || 'Not specified'}</p>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-4">
                    <p className="text-stone-500">Color</p>
                    <p className="mt-1 font-semibold text-stone-900">{product.color || 'Not specified'}</p>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-4">
                    <p className="text-stone-500">Condition</p>
                    <p className="mt-1 font-semibold text-stone-900">{product.bag_condition || 'Good'}</p>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-4">
                    <p className="text-stone-500">Category</p>
                    <p className="mt-1 font-semibold text-stone-900">
                      {product.category?.category_name || product.category_name || 'Bag'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-stone-900">Customer Reviews</h2>
                <div className="flex items-center gap-2">
                  {renderStars(averageRating, 'w-4 h-4')}
                  <span className="text-sm text-stone-600">
                    {averageRating.toFixed(1)} average ({reviews.length})
                  </span>
                </div>
              </div>

              <div className="mt-6">
                {reviewsLoading && <p className="text-stone-600">Loading reviews...</p>}

                {!reviewsLoading && reviewsError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">{reviewsError}</div>
                )}

                {!reviewsLoading && !reviewsError && reviews.length === 0 && (
                  <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-stone-600">
                    No reviews yet. Be the first to review this product.
                  </div>
                )}

                {!reviewsLoading && !reviewsError && reviews.length > 0 && (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.review_id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-stone-900">{review.user?.name || 'Anonymous'}</p>
                            <p className="text-xs text-stone-500">
                              {review.review_date ? new Date(review.review_date).toLocaleDateString() : ''}
                            </p>
                          </div>
                          {renderStars(Number(review.rating || 0), 'w-4 h-4')}
                        </div>
                        <p className="mt-2 text-stone-700">{review.comment || 'No comment provided.'}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
                {isAuthenticated ? (
                  <>
                    <h3 className="text-lg font-semibold text-stone-900">
                      {currentUserReview ? 'Edit Your Review' : 'Write a Review'}
                    </h3>

                    <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-stone-700">Rating</label>
                        <select
                          value={reviewForm.rating}
                          onChange={(e) => setReviewForm((prev) => ({ ...prev, rating: e.target.value }))}
                          className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-900 outline-none focus:border-amber-900 sm:w-48"
                        >
                          {[5, 4, 3, 2, 1].map((value) => (
                            <option key={value} value={value}>
                              {value} Star{value > 1 ? 's' : ''}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-stone-700">Comment</label>
                        <textarea
                          value={reviewForm.comment}
                          onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))}
                          rows="4"
                          className="w-full rounded-lg border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-amber-900"
                          placeholder="Share your experience with this bag..."
                        />
                      </div>

                      {reviewMessage && <p className="text-sm text-stone-700">{reviewMessage}</p>}

                      <div className="flex flex-wrap gap-3">
                        <button
                          type="submit"
                          disabled={reviewSubmitting}
                          className="rounded-lg bg-amber-900 px-5 py-2.5 font-semibold text-white transition hover:bg-amber-950 disabled:bg-stone-400"
                        >
                          {reviewSubmitting
                            ? 'Saving...'
                            : currentUserReview
                            ? 'Update Review'
                            : 'Submit Review'}
                        </button>

                        {currentUserReview && (
                          <button
                            type="button"
                            onClick={handleReviewDelete}
                            disabled={reviewDeleting}
                            className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700 disabled:bg-stone-400"
                          >
                            {reviewDeleting ? 'Deleting...' : 'Delete Review'}
                          </button>
                        )}
                      </div>
                    </form>
                  </>
                ) : (
                  <p className="text-stone-600">
                    Please <Link to="/login" className="font-semibold text-amber-900 hover:text-amber-700">log in</Link> to write a review.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="pb-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-stone-900">Related Products</h2>
                <Link to="/shop" className="text-sm font-semibold text-amber-900 hover:text-amber-700">
                  View All
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((related) => (
                  <ProductCard key={related.product_id} product={related} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
