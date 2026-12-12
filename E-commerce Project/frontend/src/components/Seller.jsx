import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiHeart } from "react-icons/fi";
import { FaShoppingCart, FaSearchPlus, FaTruck } from "react-icons/fa";
import "./ui/Seller.css";

const products = [
  {
    id: 1,
    title: "Burt's Bees Baby Bee Getting Started Gift Set",
    image: "/img/bestseller/best1.png",
    price: "$12.00",
  },
  {
    id: 2,
    title: "Celtic Cross iPhone 6 Case Eco Friendly Bamboo Wood Case",
    image: "/img/bestseller/best2.png",
    price: "$22.00",
  },
  {
    id: 3,
    title: "Chef'n Buttercup Butter Maker",
    image: "/img/bestseller/best3.png",
    price: "$12.00 – $14.00",
  },
  {
    id: 4,
    title: "Cressi Pro Light Open Heel Diving Fin",
    image: "/img/bestseller/best4.png",
    oldPrice: 65,
    price: "$55.00",
  },
  {
    id: 5,
    title: "Sample Product Five",
    image: "/img/bestseller/best5.png",
    price: "$25.00",
  },
  {
    id: 6,
    title: "Sample Product Six",
    image: "/img/bestseller/best6.png",
    price: "$18.00 – $22.00",
  },
];

// Screen size pramane ketla card dekhava
function useVisibleCount() {
  const getCount = () => {
    if (window.innerWidth >= 992) return 4;
    if (window.innerWidth >= 576) return 2;
    return 1;
  };
  const [count, setCount] = useState(getCount());

  useEffect(() => {
    const onResize = () => setCount(getCount());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return count;
}

export default function BestSellers() {
  const visible = useVisibleCount();
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(products.length - visible, 0);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  return (
    <>
      {/* ================= BEST SELLERS ================= */}
      <section className="best">
        <div className="best-heading">
          <span className="best-dot" />
          <h2 className="best-title">BEST SELLERS IN SPORT SHOES CATEGORY</h2>
          <span className="best-dot" />
        </div>

        <div className="best-slider">
          <button className="best-arrow left" onClick={prev} aria-label="Previous">
            <FiChevronLeft />
          </button>

          <div className="best-viewport">
            <div
              className="best-track"
              style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
            >
              {products.map((p) => (
                <div
                  key={p.id}
                  className="best-item"
                  style={{ flex: `0 0 ${100 / visible}%` }}
                >
                  <a href="#" className="best-img-wrap">
                    <img src={p.image} alt={p.title} />
                  </a>

                  <a href="#" className="best-name" title={p.title}>
                    {p.title}
                  </a>

                  <div className="best-price">
                    {p.oldPrice && (
                      <span className="old-price">${p.oldPrice.toFixed(2)}</span>
                    )}
                    <span>{p.price}</span>
                  </div>

                  {/* Hover par dekhase */}
                  <div className="best-actions">
                    <button className="best-cart">
                      <FaShoppingCart /> Add to cart
                    </button>
                    <span className="best-icons">
                      <FiHeart />
                      <FaSearchPlus />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="best-arrow right" onClick={next} aria-label="Next">
            <FiChevronRight />
          </button>
        </div>
      </section>

      {/* ================= PROMO BANNERS ================= */}
      <section className="promo">
        <div className="promo-row">
          {/* Left banner */}
          <a href="#" className="promo-box promo-delivery">
            <div className="promo-text">
              <h3>Free 2-Day Delivery On Millions Of Items</h3>
              <p>On orders of $35 or more</p>
            </div>
            <img src="/img/delivery.png" alt="" className="promo-img" />
          </a>

          {/* Right banner */}
          <a href="#" className="promo-box promo-pickup">
            <div className="promo-text">
              <h3>Fast Store Pickup.</h3>
              <p>Ready in one hour.</p>
            </div>
            <FaTruck className="promo-truck" />
          </a>
        </div>
      </section>
    </>
  );
}