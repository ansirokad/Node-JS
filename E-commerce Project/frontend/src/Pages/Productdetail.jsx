import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaHeart, FaMinus, FaPlus,
  FaFacebookF, FaTwitter, FaGooglePlusG, FaPinterestP,
} from "react-icons/fa";
import "../components/ui/ProductDetail.css";

// slug mathi collection nu naam
const collectionNames = {
  "clothing-and-accessories": "Clothing and Accessories",
  "computers-and-printers": "Computers and Printers",
  "food-and-gift-baskets": "Food and Gift Baskets",
  "furniture": "Furniture",
  "gift-cards-and-tickets": "Gift Cards and Tickets",
  "goods-for-children": "Goods for Children",
  "health-and-beauty": "Health and Beauty",
  "home-and-decor": "Home and Decor",
};

const money = (n) => `$${Number(n).toFixed(2)}`;

// data = App.jsx mathi aavelo badha products no array
export default function Productdetail({ data = [] }) {
  const { id } = useParams();
  const list = Array.isArray(data) ? data : [];
  const product = list.find((p) => String(p.id) === id);

  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);

  // Bijo product khule to qty ane image reset karo
  useEffect(() => {
    setQty(1);
    setActive(0);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <main className="pd-page container py-5 text-center">
        <p>Product malyo nahi.</p>
        <Link to="/catalog" className="pd-back">← Back to Catalog</Link>
      </main>
    );
  }

  const images = product.images || [product.image, product.image2].filter(Boolean);
  const available = product.status !== "unavailable";
  const stock = product.stock ?? 99;
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  const changeQty = (n) => setQty((q) => Math.max(1, q + n));

  const addToCart = () => {
    console.log("Add to cart:", { id: product.id, qty });
  };

  return (
    <main className="pd-page container-fluid px-3 px-lg-5 pb-5">
      <div className="row g-4">
        {/* Thumbnails */}
        <div className="col-3 col-lg-2 order-2 order-lg-1">
          <div className="pd-thumbs">
            {images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                className={`pd-thumb ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}
              >
                <img src={src} alt={`${product.title} ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Main image */}
        <div className="col-9 col-lg-5 order-1 order-lg-2">
          <div className="pd-main-img">
            <img src={images[active]} alt={product.title} />
          </div>
        </div>

        {/* Info */}
        <div className="col-12 col-lg-5 order-3">
          <h1 className="pd-title">{product.title}</h1>

          <p className="pd-row">
            <strong>Availability:</strong>{" "}
            {available ? (
              <span className="pd-green">{stock} items</span>
            ) : (
              <span className="pd-red">Unavailable</span>
            )}
          </p>

          {product.sku && (
            <p className="pd-row"><strong>SKU:</strong> {product.sku}</p>
          )}
          {product.barcode && (
            <p className="pd-row"><strong>Barcode:</strong> {product.barcode}</p>
          )}

          <p className="pd-row">
            <strong>Collections:</strong>{" "}
            {product.collection && (
              <Link to={`/collections/${product.collection}`} className="pd-link">
                {collectionNames[product.collection] || product.collection}
              </Link>
            )}
          </p>

          {product.type && (
            <p className="pd-row"><strong>Product type:</strong> {product.type}</p>
          )}
          {product.vendor && (
            <p className="pd-row"><strong>Vendor:</strong> {product.vendor}</p>
          )}

          {/* Price + quantity */}
          <div className="pd-price-row">
            <span className="pd-price">{money(product.price)}</span>
            {product.oldPrice && <span className="pd-old">{money(product.oldPrice)}</span>}
            {discount > 0 && <span className="pd-badge">- {discount}%</span>}

            <span className="pd-qty-label">Quantity:</span>
            <div className="pd-qty">
              <button type="button" onClick={() => changeQty(-1)} aria-label="Decrease">
                <FaMinus />
              </button>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              />
              <button type="button" onClick={() => changeQty(1)} aria-label="Increase">
                <FaPlus />
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="pd-actions">
            <button
              type="button"
              className="pd-cart-btn"
              onClick={addToCart}
              disabled={!available}
            >
              {available ? "ADD TO CART" : "UNAVAILABLE"}
            </button>

            <a href="#wishlist" className="pd-wish">
              <FaHeart /> Add to the wishlist
            </a>
          </div>

          {/* Social */}
          <div className="pd-social">
            <a href="#facebook" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#twitter" aria-label="Twitter"><FaTwitter /></a>
            <a href="#google" aria-label="Google plus"><FaGooglePlusG /></a>
            <a href="#pinterest" aria-label="Pinterest"><FaPinterestP /></a>
          </div>
        </div>
      </div>
    </main>
  );
}