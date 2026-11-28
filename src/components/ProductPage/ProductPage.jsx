import "./ProductPage.css";
import { useEffect, useState } from "react";
import StoreLogo from "../StoreLogo/StoreLogo";
import shoppingCart from "../../assets/Shopping cart.png";
import leftArrowImage from "../../assets/left arrow.png";
import rightArrowImage from "../../assets/right arrow.png";

function getReviewsStorageKey(productId) {
  return `product-reviews:${productId}`;
}

function ProductPage({ product, onAddToCart }) {
  const descriptionParagraphs = (
    Array.isArray(product.description)
      ? product.description
      : [product.description ?? ""]
  )
    .flatMap((paragraph) => paragraph.split(/\r?\n[ \t]*\r?\n/))
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const [quantity, setQuantity] = useState(1);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewName, setReviewName] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviews, setReviews] = useState(() => {
    try {
      const stored = localStorage.getItem(getReviewsStorageKey(product._id));
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error("Failed to load reviews:", err);
      return [];
    }
  });
  const productImages =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [product.image];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [product._id]);

  const selectedImage = productImages[selectedImageIndex] || productImages[0];

  useEffect(() => {
    try {
      const stored = localStorage.getItem(getReviewsStorageKey(product._id));
      setReviews(stored ? JSON.parse(stored) : []);
    } catch (err) {
      console.error("Failed to load reviews:", err);
      setReviews([]);
    }
  }, [product._id]);

  useEffect(() => {
    try {
      localStorage.setItem(
        getReviewsStorageKey(product._id),
        JSON.stringify(reviews),
      );
    } catch (err) {
      console.error("Failed to save reviews:", err);
    }
  }, [product._id, reviews]);

  function handleAddToCart() {
    onAddToCart(product, quantity > 0 ? quantity : 1);
  }

  function handlePreviousImage() {
    if (productImages.length > 1) {
      setSelectedImageIndex((prevIndex) =>
        prevIndex === 0 ? productImages.length - 1 : prevIndex - 1,
      );
    }
  }

  function handleNextImage() {
    if (productImages.length > 1) {
      setSelectedImageIndex(
        (prevIndex) => (prevIndex + 1) % productImages.length,
      );
    }
  }

  function handleReviewSubmit(event) {
    event.preventDefault();

    if (selectedRating === 0) {
      setReviewError("Please select a rating.");
      return;
    }

    setReviews((prevReviews) => [
      ...prevReviews,
      {
        id: Date.now(),
        date: new Date().toISOString(),
        rating: selectedRating,
        comment: reviewComment,
        name: reviewName,
        title: reviewTitle,
      },
    ]);
    setSelectedRating(0);
    setReviewComment("");
    setReviewName("");
    setReviewTitle("");
    setReviewError("");
    setIsReviewOpen(false);
  }

  return (
    <main className="product-page">
      <StoreLogo showStoreName={false} />
      <article className="product-page__details">
        <div className="product-page__gallery">
          <div className="product-page__image-container">
            {productImages.length > 1 && (
              <button
                aria-label="Previous product image"
                className="product-page__image-arrow product-page__image-arrow_left"
                onClick={handlePreviousImage}
                type="button"
              >
                <img
                  className="product-page__arrow-icon"
                  alt="left arrow"
                  src={leftArrowImage}
                />
              </button>
            )}
            <img
              alt={product.name}
              className={`product-page__image${
                productImages.length > 1
                  ? " product-page__image--clickable"
                  : ""
              }`}
              onClick={handleNextImage}
              src={selectedImage}
            />
            {productImages.length > 1 && (
              <button
                aria-label="Next product image"
                className="product-page__image-arrow product-page__image-arrow_right"
                onClick={handleNextImage}
                type="button"
              >
                <img alt="right arrow" src={rightArrowImage} />
              </button>
            )}
          </div>
          {productImages.length > 1 && (
            <div className="product-page__thumbnails">
              {productImages.map((image, index) => (
                <button
                  aria-label={`View ${product.name} image ${index + 1}`}
                  aria-pressed={index === selectedImageIndex}
                  className={`product-page__thumbnail${
                    index === selectedImageIndex
                      ? " product-page__thumbnail--selected"
                      : ""
                  }`}
                  key={`${image}-${index}`}
                  onClick={() => setSelectedImageIndex(index)}
                  type="button"
                >
                  <img
                    className="product-page__thumbnail-icon"
                    alt="product image"
                    src={image}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="product-page__information">
          <h1 className="product-page__title">{product.name}</h1>
          <p className="product-page__price">${product.price.toFixed(2)}</p>
          <p className="product-page__stock">Stock: {product.stock}</p>
          <div className="product-page__cart-controls">
            <label
              className="product-page__cart-quantity"
              htmlFor="product-quantity"
            >
              Quantity
            </label>
            <input
              className="product-page__cart-input"
              id="product-quantity"
              min="1"
              onChange={(event) => setQuantity(Number(event.target.value))}
              type="number"
              value={quantity}
            />
            <button
              className="product-page__add-to-cart"
              onClick={handleAddToCart}
              type="button"
            >
              {/* Makes shopping cart image visible */}
              <img
                className="product-page__shopping-cart"
                alt="Add to cart"
                src={shoppingCart}
              />
            </button>
          </div>
          <h2 className="product-page__description-title">Description</h2>
          {descriptionParagraphs.map((paragraph, index) => (
            <p
              className="product-page__description"
              key={`${product._id}-description-${index}`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>

      <section className="product-page__review-section">
        <h2 className="product-page__review">Reviews</h2>
        <button
          className="product-page__add-review-btn"
          onClick={() => setIsReviewOpen(true)}
          type="button"
        >
          Write a Review
        </button>
        {isReviewOpen && (
          <form
            className="product-page__review-form"
            onSubmit={handleReviewSubmit}
          >
            <div className="product-page__review-rating">
              <label className="product-page__review" htmlFor="review-rating">
                Rating
              </label>
              <div
                aria-label="Rating"
                className="product-page__review-stars"
                id="review-rating"
                role="radiogroup"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const isActive = star <= (hoveredRating || selectedRating);

                  return (
                    <button
                      aria-label={`${star} star${star > 1 ? "s" : ""}`}
                      aria-pressed={isActive}
                      className={`product-page__review-star${
                        isActive ? " product-page__review-star--selected" : ""
                      }`}
                      key={star}
                      onClick={() => setSelectedRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      type="button"
                    >
                      ★
                    </button>
                  );
                })}
              </div>
            </div>
            <label
              className="product-page__review-name"
              htmlFor="review-comment"
            >
              Your Name
            </label>
            <textarea
              className="product-page__review-name-input"
              id="review-name"
              onChange={(event) => setReviewName(event.target.value)}
              placeholder="Your Name"
              required
              rows="4"
              value={reviewName}
            />
            <label
              className="product-page__review-title"
              htmlFor="review-comment"
            >
              Title
            </label>
            <textarea
              className="product-page__review-title-input"
              id="review-title"
              onChange={(event) => setReviewTitle(event.target.value)}
              placeholder="Title"
              required
              rows="4"
              value={reviewTitle}
            />
            <label
              className="product-page__review-review"
              htmlFor="review-comment"
            >
              Review
            </label>
            <textarea
              className="product-page__review-input"
              id="review-comment"
              onChange={(event) => setReviewComment(event.target.value)}
              placeholder="Write your review"
              required
              rows="4"
              value={reviewComment}
            />
            {reviewError && (
              <p className="product-page__review-error">{reviewError}</p>
            )}
            <div className="product-page__review-actions">
              <button className="product-page__review-submit" type="submit">
                Submit Review
              </button>
              <button
                className="product-page__cancel-btn"
                onClick={() => {
                  setIsReviewOpen(false);
                  setSelectedRating(0);
                  setReviewComment("");
                  setReviewName("");
                  setReviewTitle("");
                  setReviewError("");
                }}
                type="button"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        {reviews.length > 0 && (
          <ul className="product-page__review-list">
            {reviews.map((review) => (
              <li className="product-page__review-item" key={review.id}>
                <span className="product-page__review-item-stars">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </span>
                {review.name && (
                  <p className="product-page__review-item-name">
                    {review.name}
                  </p>
                )}
                {review.date && (
                  <time
                    className="product-page__review-item-date"
                    dateTime={review.date}
                  >
                    Posted {new Date(review.date).toLocaleDateString()}
                  </time>
                )}
                {review.title && (
                  <p className="product-page__review-item-title">
                    {review.title}
                  </p>
                )}
                <p className="product-page__review-item-comment">
                  {review.comment}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default ProductPage;
