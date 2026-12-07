import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./ui/HeroSection.css";

const slides = [
  "/img/slide1.png",
  "/img/slide2.png",
  "/img/slide3.png",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = () =>
    setCurrent((prev) => (prev + 1) % slides.length);

  const prev = () =>
    setCurrent((prev) =>
      (prev - 1 + slides.length) % slides.length
    );

  useEffect(() => {
    const timer = setInterval(next, 4000);

    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="hero">
      <div className="container-fluid h-100">
        <div className="row h-100 align-items-center">

          {/* Text */}
          <div className="col-12 col-lg-6 hero-text order-2 order-lg-1">
            <h1 className="hero-title">
              We Ship Over 45 Million Products Worldwide
            </h1>

            <a href="/collections" className="btn hero-btn">
              SHOP NOW
            </a>
          </div>

          {/* Background Image Slider */}
          <div className="col-12 col-lg-6 h-100 position-relative order-1 order-lg-2">

            <div className="hero-slider">
              {slides.map((src, index) => (
                <div
                  key={index}
                  className={`hero-img ${
                    index === current ? "active" : ""
                  }`}
                  style={{
                    backgroundImage: `url(${src})`,
                  }}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="hero-arrows">
              <button onClick={prev} aria-label="Previous">
                <FiChevronLeft />
              </button>

              <button onClick={next} aria-label="Next">
                <FiChevronRight />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}