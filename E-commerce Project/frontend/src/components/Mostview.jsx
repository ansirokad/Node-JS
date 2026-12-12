
import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiHeart } from "react-icons/fi";
import { FaShoppingCart, FaSearchPlus } from "react-icons/fa";
import axios from "axios";
import "./ui/MostView.css";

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

  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:3000/getproducts")
      .then((res) => {
        setProducts(res.data.allProducts.slice(-6).reverse());
      })
      .catch((error) => {
        console.log("Product fetch error:", error);
      });
  }, []);

  const maxIndex = Math.max(products.length - visible, 0);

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
    <section className="most">

      <div className="most-heading">
        <span className="most-dot" />
        <h2 className="most-title">MOST-VIEWED ITEMS</h2>
        <span className="most-dot" />
      </div>

      <div className="most-slider">

        <button
          className="most-arrow left"
          onClick={prev}
          aria-label="Previous"
        >
          <FiChevronLeft />
        </button>

        <div className="most-viewport">
          <div
            className="most-track"
            style={{
              transform: `translateX(-${index * (100 / visible)}%)`
            }}
          >

            {products.map((p) => (
              <div
                key={p._id}
                className="most-item"
                style={{ flex: `0 0 ${100 / visible}%` }}
              >

                <a href="#" className="most-img-wrap">
                  <img src={p.image} alt={p.name} />
                </a>

                <a href="#" className="most-name" title={p.name}>
                  {p.name}
                </a>

                <div className="most-price">
                  <span>₹{p.price}</span>
                </div>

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

        <button
          className="most-arrow right"
          onClick={next}
          aria-label="Next"
        >
          <FiChevronRight />
        </button>

      </div>
    </section>
  );
}
