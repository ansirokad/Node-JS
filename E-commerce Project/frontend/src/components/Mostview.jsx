import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiHeart } from "react-icons/fi";
import { FaShoppingCart, FaSearchPlus } from "react-icons/fa";
import "./ui/MostView.css";

const products = [
  {
    id: 1,
    title: "Jack Wolfskin Men's Gecko Fleece Pullover",
    image: "/img/most1.png",
    price: "$46.00",
  },
  {
    id: 2,
    title: "Golden State Fruit California Fruit Gift Box",
    image: "/img/most2.png",
    price: "$45.00 – $51.00",
  },
  {
    id: 3,
    title: "Douwe Egberts Excellent Aroma Whole Beans Coffee 500 g",
    image: "/img/most3.png",
    price: "$31.00",
  },
  {
    id: 4,
    title: "Cressi Pro Light Open Heel Diving Fin",
    image: "/img/most4.png",
    oldPrice: 65,
    price: "$55.00",
  },
  {
    id: 5,
    title: "Sample Product Five",
    image: "/img/most5.png",
    price: "$25.00",
  },
  {
    id: 6,
    title: "Sample Product Six",
    image: "/img/most6.png",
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

export default function MostViewed() {
  const visible = useVisibleCount();
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(products.length - visible, 0);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  return (
    <section className="most">
      {/* Title with blue dots */}
      <div className="most-heading">
        <span className="most-dot" />
        <h2 className="most-title">MOST-VIEWED ITEMS</h2>
        <span className="most-dot" />
      </div>

      <div className="most-slider">
        <button className="most-arrow left" onClick={prev} aria-label="Previous">
          <FiChevronLeft />
        </button>

        <div className="most-viewport">
          <div
            className="most-track"
            style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
          >
            {products.map((p) => (
              <div
                key={p.id}
                className="most-item"
                style={{ flex: `0 0 ${100 / visible}%` }}
              >
                <a href="#" className="most-img-wrap">
                  <img src={p.image} alt={p.title} />
                </a>

                <a href="#" className="most-name" title={p.title}>
                  {p.title}
                </a>

                <div className="most-price">
                  {p.oldPrice && (
                    <span className="most-old-price">
                      ${p.oldPrice.toFixed(2)}
                    </span>
                  )}
                  <span>{p.price}</span>
                </div>

                {/* Hover par dekhase */}
                <div className="most-actions">
                  <button className="most-cart">
                    <FaShoppingCart /> Add to cart
                  </button>
                  <span className="most-icons">
                    <FiHeart />
                    <FaSearchPlus />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="most-arrow right" onClick={next} aria-label="Next">
          <FiChevronRight />
        </button>
      </div>
    </section>
  );
}