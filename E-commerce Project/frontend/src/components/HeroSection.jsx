
import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./ui/HeroSection.css";

const slides = [
  "/img/slide/slide1.png",
  "/img/slide/slide2.png",
  "/img/slide/slide3.png",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prev = () => {
    setCurrent((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      <div className="container-fluid h-100">
        <div className="row h-100 align-items-center">

          {/* Left Text */}
          <div className="col-12 col-lg-6 hero-text">
            <h1 className="hero-title">
              We Ship Over 45 Million Products Worldwide
            </h1>

            <a href="/collections" className="btn hero-btn">
              SHOP NOW
            </a>
          </div>

          {/* Right Image Slider */}
          <div className="col-12 col-lg-6 hero-image-box">

            <div className="hero-slider">
              {slides.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt="Featured product"
                  className={`hero-img ${
                    index === current ? "active" : ""
                  }`}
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
