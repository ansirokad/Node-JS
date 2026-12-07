import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaThLarge, FaList, FaShoppingCart, FaBan,
  FaRegHeart, FaSearchPlus, FaAngleLeft, FaAngleRight, FaAngleUp,
} from "react-icons/fa";
import "../components/ui/Cardlayout.css"; // card, toolbar, pagination nu CSS
import "../components/ui/Catalog.css";    // sidebar widgets nu CSS

const collections = [
  { slug: "clothing-and-accessories", title: "Clothing and Accessories" },
  { slug: "computers-and-printers", title: "Computers and Printers" },
  { slug: "food-and-gift-baskets", title: "Food and Gift Baskets" },
  { slug: "furniture", title: "Furniture" },
  { slug: "gift-cards-and-tickets", title: "Gift Cards and Tickets" },
  { slug: "goods-for-children", title: "Goods for Children" },
  { slug: "health-and-beauty", title: "Health and Beauty" },
  { slug: "home-and-decor", title: "Home and Decor" },
  { slug: "jewelry", title: "Jewelry" },
  { slug: "office-products", title: "Office Products" },
];

const SIZES = ["L", "XL", "XXL"];

const COLORS = [
  { name: "Black", code: "#000000" },
  { name: "Red", code: "#de5050" },
  { name: "Green", code: "#25901a" },
  { name: "Beige", code: "#ebddc5" },
  { name: "Blue", code: "#4351ca" },
];

const money = (n) => `$${Number(n).toFixed(2)}`;

function Price({ p }) {
  return (
    <p className="cd-price">
      {p.oldPrice && <span className="cd-old">{money(p.oldPrice)}</span>}
      <span>{money(p.price)}</span>
      {p.priceMax && (
        <>
          <span className="cd-dash">–</span>
          <span>{money(p.priceMax)}</span>
        </>
      )}
    </p>
  );
}

function CartButton({ p }) {
  if (p.status === "unavailable") {
    return (
      <button type="button" className="cd-btn cd-btn-disabled" disabled>
        <FaBan /> Unavailable
      </button>
    );
  }
  if (p.status === "variant") {
    return (
      <Link to={`/products/${p.id}`} className="cd-btn">
        <FaShoppingCart /> Choose variant
      </Link>
    );
  }
  return (
    <button type="button" className="cd-btn" onClick={() => console.log("Add to cart:", p.id)}>
      <FaShoppingCart /> Add to cart
    </button>
  );
}

// data = badha products (array) ke products object, banne chale
export default function Catalog({ data = [] }) {
  const all = Array.isArray(data) ? data : Object.values(data || {}).flat();

  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("manual");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState("");     // selected size
  const [color, setColor] = useState("");   // selected color
  const [showTop, setShowTop] = useState(false);

  // Filter / sort badlay to pehla page par
  useEffect(() => {
    setPage(1);
  }, [perPage, sort, size, color]);

  // Scroll to top button
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = useMemo(() => {
    let arr = [...all];
    if (size) arr = arr.filter((p) => (p.sizes || []).includes(size));
    if (color) arr = arr.filter((p) => (p.colors || []).includes(color));

    if (sort === "title-asc") arr.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "title-desc") arr.sort((a, b) => b.title.localeCompare(a.title));
    if (sort === "price-asc") arr.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") arr.sort((a, b) => b.price - a.price);
    return arr;
  }, [all, sort, size, color]);

  const total = items.length;
  const totalPages = Math.max(Math.ceil(total / perPage), 1);
  const from = total === 0 ? 0 : (page - 1) * perPage + 1;
  const to = Math.min(page * perPage, total);
  const visible = items.slice((page - 1) * perPage, page * perPage);

  const sideProducts = all.slice(0, 3); // sidebar na "Products" widget mate

  return (
    <main className="cd-page container-fluid px-3 px-lg-5 pb-5">
      <div className="row">
        {/* ============ Sidebar ============ */}
        <aside className="col-12 col-lg-3 ct-sidebar">
          {/* Collections */}
          <div className="ct-widget">
            <h3 className="ct-widget-title">Collections</h3>
            <ul className="list-unstyled ct-links">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link to={`/collections/${c.slug}`}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Size */}
          <div className="ct-widget">
            <h3 className="ct-widget-title">Size</h3>
            <div className="ct-sizes">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`ct-size ${size === s ? "active" : ""}`}
                  onClick={() => setSize(size === s ? "" : s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="ct-widget">
            <h3 className="ct-widget-title">Color</h3>
            <div className="ct-colors">
              {COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  className={`ct-color ${color === c.name ? "active" : ""}`}
                  style={{ backgroundColor: c.code }}
                  onClick={() => setColor(color === c.name ? "" : c.name)}
                />
              ))}
            </div>
          </div>

          {/* Banner */}
          <div className="ct-widget">
            <Link to="/collections/clothing-and-accessories" className="ct-banner">
              <div className="ct-banner-img" />
              <div className="ct-banner-caption">
                <h3>NEW COLLECTION</h3>
                <p>OF FASHION CLOTHES</p>
              </div>
            </Link>
          </div>

          {/* Products */}
          <div className="ct-widget">
            <h3 className="ct-widget-title">Products</h3>
            <ul className="list-unstyled ct-side-products">
              {sideProducts.map((p) => (
                <li key={p.id}>
                  <Link to={`/products/${p.id}`} className="ct-side-img">
                    <img src={p.image} alt={p.title} />
                  </Link>
                  <div className="ct-side-info">
                    <Link to={`/products/${p.id}`} className="ct-side-name">
                      {p.title.length > 27 ? p.title.slice(0, 27) + "..." : p.title}
                    </Link>
                    <div className="ct-side-price">
                      {money(p.price)}
                      {p.oldPrice && <span className="cd-old ms-2">{money(p.oldPrice)}</span>}
                    </div>
                    <Link to={`/products/${p.id}`} className="ct-view-btn">View</Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ============ Content ============ */}
        <section className="col-12 col-lg-9">
          <h1 className="cd-title">PRODUCTS</h1>

          {/* Toolbar */}
          <div className="cd-toolbar d-flex flex-wrap align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <button
                type="button"
                className={`view-btn ${view === "grid" ? "active" : ""}`}
                onClick={() => setView("grid")}
                aria-label="Grid view"
              >
                <FaThLarge />
              </button>
              <button
                type="button"
                className={`view-btn ${view === "list" ? "active" : ""}`}
                onClick={() => setView("list")}
                aria-label="List view"
              >
                <FaList />
              </button>

              <label htmlFor="sort_by" className="cd-label ms-2">Sort by:</label>
              <select
                id="sort_by"
                className="cd-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="manual">Featured</option>
                <option value="title-asc">Name: A – Z</option>
                <option value="title-desc">Name: Z – A</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </div>

            <div className="d-flex align-items-center gap-3">
              <span className="cd-label">{total} items</span>
              <label htmlFor="show_no" className="cd-label">Show:</label>
              <select
                id="show_no"
                className="cd-select cd-select-sm"
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
              >
                <option value={6}>6</option>
                <option value={9}>9</option>
                <option value={12}>12</option>
              </select>
            </div>
          </div>

          {/* Cards */}
          {visible.length === 0 ? (
            <p className="text-center py-5">Koi product nathi.</p>
          ) : (
            <div className="row g-4">
              {visible.map((p) => (
                <div
                  key={p.id}
                  className={view === "grid" ? "col-12 col-sm-6 col-xl-4" : "col-12"}
                >
                  <div className={`cd-card ${view === "list" ? "list" : ""}`}>
                    <Link to={`/products/${p.id}`} className="cd-img">
                      <img className="img-1" src={p.image} alt={p.title} />
                      {p.image2 && <img className="img-2" src={p.image2} alt={p.title} />}
                    </Link>

                    <div className="cd-info">
                      <h3 className="cd-name">
                        <Link to={`/products/${p.id}`}>{p.title}</Link>
                      </h3>

                      {p.desc && view === "list" && <p className="cd-desc">{p.desc}</p>}

                      <Price p={p} />

                      {p.colors && p.colors.length > 0 && (
                        <div className="cd-colors">
                          {p.colors.map((c) => (
                            <span key={c} className="cd-color" style={{ backgroundColor: c }} title={c} />
                          ))}
                        </div>
                      )}

                      <div className="cd-links">
                        <CartButton p={p} />
                        <a href="#wishlist" className="cd-icon" title="Add to the wishlist">
                          <FaRegHeart />
                        </a>
                        <Link to={`/products/${p.id}`} className="cd-icon" title="Quick view">
                          <FaSearchPlus />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {total > 0 && (
            <div className="cd-pagination-wrap">
              <p className="cd-page-text">
                {from} – {to} product(s) of {total}
              </p>

              <div className="cd-pagination">
                <button
                  type="button"
                  className="cd-prev-next"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  <FaAngleLeft /> Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={n === page ? "active" : ""}
                    onClick={() => setPage(n)}
                  >
                    {n}
                  </button>
                ))}

                <button
                  type="button"
                  className="cd-prev-next"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next <FaAngleRight />
                </button>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Back to top button */}
      {showTop && (
        <button
          type="button"
          className="ct-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <FaAngleUp />
        </button>
      )}
    </main>
  );
}