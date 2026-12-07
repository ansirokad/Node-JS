import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiHeart } from "react-icons/fi";
import { FaBan, FaSearchPlus } from "react-icons/fa";
import "./ui/DealsToday.css";

const products = [
  {
    id: 1,
    title: "Air Jordan Baby infant 3Pcs sets bodysuit layette",
    image: "/img/deal1.png",
    oldPrice: 219,
    price: "$40.00",
    available: true,
  },
  {
    id: 2,
    title: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set",
    image: "/img/deal2.png",
    price: "$10.00 – $14.00",
    available: true,
  },
  {
    id: 3,
    title: "Alexander McQueen 344023BUK0O 2305",
    image: "/img/deal3.png",
    price: "$299.00",
    available: false,
  },
  {
    id: 4,
    title: "Alka seltzer Original Effervescent Tablets 72 Count",
    image: "/img/deal4.png",
    price: "$6.00 – $9.00",
    available: true,
  },
  {
    id: 5,
    title: "Sample Product Five",
    image: "/img/deal5.png",
    price: "$25.00",
    available: true,
  },
  {
    id: 6,
    title: "Sample Product Six",
    image: "/img/deal6.png",
    price: "$18.00 – $22.00",
    available: true,
  },
];

// Hamesha 4 card ek line ma dekhava
const VISIBLE = 4;

export default function TodaysDeals() {
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(products.length - VISIBLE, 0);

  // Index limit ni bahar na jay te mate
  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  return (
    <section className="deals">
      {/* Title with blue dots */}
      <div className="deals-heading">
        <span className="deals-dot" />
        <h2 className="deals-title">TODAY'S DEALS</h2>
        <span className="deals-dot" />
      </div>

      <div className="deals-slider">
        <button className="deals-arrow left" onClick={prev} aria-label="Previous">
          <FiChevronLeft />
        </button>

        <div className="deals-viewport">
          <div
            className="deals-track"
            style={{ transform: `translateX(-${index * (100 / VISIBLE)}%)` }}
          >
            {products.map((p) => (
              <div
                key={p.id}
                className="deals-item"
                style={{ flex: `0 0 ${100 / VISIBLE}%` }}
              >
                <a href="#" className="deals-img-wrap">
                  <img src={p.image} alt={p.title} />
                </a>

                <a href="#" className="deals-name" title={p.title}>
                  {p.title}
                </a>

                <div className="deals-price">
                  {p.oldPrice && (
                    <span className="old-price">${p.oldPrice.toFixed(2)}</span>
                  )}
                  <span>{p.price}</span>
                </div>

                {!p.available && (
                  <div className="deals-unavailable">
                    <span className="d-flex align-items-center gap-2">
                      <FaBan /> Unavailable
                    </span>
                    <span className="d-flex align-items-center gap-2">
                      <FiHeart />
                      <FaSearchPlus />
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <button className="deals-arrow right" onClick={next} aria-label="Next">
          <FiChevronRight />
        </button>
      </div>
    </section>
  );
}