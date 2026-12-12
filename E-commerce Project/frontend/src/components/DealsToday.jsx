
import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiHeart } from "react-icons/fi";
import { FaBan, FaSearchPlus } from "react-icons/fa";
import axios from "axios";
import "./ui/DealsToday.css";

const VISIBLE = 4;

export default function TodaysDeals() {
  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:3000/getproducts")
      .then((res) => {
        setProducts(res.data.allProducts.slice(0, 6));
      })
      .catch((error) => {
        console.log("Product fetch error:", error);
      });
  }, []);

  const maxIndex = Math.max(products.length - VISIBLE, 0);

  useEffect(() => {
    if (index > maxIndex) {
      setIndex(maxIndex);
    }
  }, [maxIndex, index]);

  const next = () => {
    setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  };

  const prev = () => {
    setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  };

  return (
    <section className="deals">

      <div className="deals-heading">
        <span className="deals-dot" />
        <h2 className="deals-title">TODAY'S DEALS</h2>
        <span className="deals-dot" />
      </div>

      <div className="deals-slider">

        <button
          className="deals-arrow left"
          onClick={prev}
          aria-label="Previous"
        >
          <FiChevronLeft />
        </button>

        <div className="deals-viewport">
          <div
            className="deals-track"
            style={{
              transform: `translateX(-${index * (100 / VISIBLE)}%)`
            }}
          >

            {products.map((p) => (
              <div
                key={p._id}
                className="deals-item"
                style={{ flex: `0 0 ${100 / VISIBLE}%` }}
              >

                <a href="#" className="deals-img-wrap">
                  <img src={p.image} alt={p.name} />
                </a>

                <a href="#" className="deals-name" title={p.name}>
                  {p.name}
                </a>

                <div className="deals-price">
                  <span>₹{p.price}</span>
                </div>

                {Number(p.stock) === 0 && (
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

        <button
          className="deals-arrow right"
          onClick={next}
          aria-label="Next"
        >
          <FiChevronRight />
        </button>

      </div>
    </section>
  );
}
