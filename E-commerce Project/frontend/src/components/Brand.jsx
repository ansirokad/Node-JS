
import { Link } from "react-router-dom";
import "./ui/Brand.css";

const brands = [
  { name: "Level Shoes", image: "/img/brand/level.png" },
  { name: "Geox", image: "/img/brand/geox.png" },
  { name: "Sava", image: "/img/brand/sava.png" },
  { name: "Boxfresh", image: "/img/brand/boxfresh.png" },
  { name: "Ahinsa Shoes", image: "/img/brand/ahinsa.png" },
  { name: "Converse", image: "/img/brand/converse.png" },
  { name: "Lacoste", image: "/img/brand/lacoste.png" },
  { name: "Jimmy Choo", image: "/img/brand/jimmy-choo.png" },
  { name: "Pleaser", image: "/img/brand/pleaser.png" },
  { name: "Ellie", image: "/img/brand/ellie.png" },
  { name: "Clarks", image: "/img/brand/clarks.png" },
  { name: "New Balance", image: "/img/brand/new-balance.png" },
];

export default function Brand() {
  return (
    <section className="brand-section">
      <h2 className="brand-heading">SHOP BY BRAND</h2>

      <div className="brand-grid">
        {brands.map((brand, index) => (
          <div className="brand-item" key={index}>
            <img src={brand.image} alt={brand.name} />
          </div>
        ))}
      </div>

      <div className="brand-button">
        <Link to="/brands">SEE ALL BRANDS</Link>
      </div>
    </section>
  );
}
