import { useState, useMemo, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaThLarge, FaList } from "react-icons/fa";
import "../components/ui/Cardlayout.css";
import axios from "axios";

const SIZES = ["L", "XL", "XXL"];

const COLORS = [
  { name: "Black", hex: "#000000" },
  { name: "Red", hex: "#d9534f" },
  { name: "Green", hex: "#2e9b2e" },
  { name: "Beige", hex: "#eadfc8" },
  { name: "Blue", hex: "#3f51d9" },
];

const makeSlug = (name) =>
  String(name || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");

export default function Cardlayout() {
  const [collections, setCollections] = useState([]);
  const [alldata, setAlldata] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = "http://localhost:3000/getproducts";
  const API2 = "http://localhost:3000/allcategory";

  const { slug } = useParams();

  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("featured");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);

  // Fetch Products and Categories
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        const [productResponse, categoryResponse] =
          await Promise.all([
            axios.get(API),
            axios.get(API2),
          ]);

        setAlldata(productResponse.data.allProducts || []);
        setCollections(categoryResponse.data.allcategory || []);
      } catch (error) {
        console.log("API Error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const current = collections.find((c) => {
    return (
      makeSlug(c.categoryname) === makeSlug(slug) ||
      makeSlug(c.description) === makeSlug(slug) ||
      String(c._id) === String(slug)
    );
  });

  // Reset Page
  useEffect(() => {
    setPage(1);
  }, [slug, perPage, sort, size, color]);

  const items = useMemo(() => {
    if (!current) return [];

    let list = alldata.filter((p) => {
      const productCategory = p.category;

      if (typeof productCategory === "object" && productCategory !== null) {
        if (
          String(productCategory._id) === String(current._id)
        ) {
          return true;
        }
        return (
          makeSlug(productCategory.categoryname) ===
          makeSlug(current.categoryname)
        );
      }

      return (
        String(productCategory) === String(current._id) ||
        makeSlug(productCategory) === makeSlug(current.categoryname)
      );
    });

    if (size) {
      list = list.filter(
        (p) => !p.sizes || p.sizes.includes(size)
      );
    }

    if (color) {
      list = list.filter(
        (p) => !p.colors || p.colors.includes(color)
      );
    }

    if (sort === "price-asc") {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sort === "price-desc") {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (sort === "title") {
      list.sort((a, b) =>
        (a.name || "").localeCompare(b.name || "")
      );
    }

    return list;
  }, [alldata, current, sort, size, color]);

  // Pagination
  const totalPages = Math.max(
    Math.ceil(items.length / perPage),
    1
  );

  const visible = items.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return (
    <main className="cd-page container-fluid px-3 px-lg-5 pb-5">
      <div className="row">

        {/* Sidebar */}
        <aside className="col-12 col-lg-3 cd-sidebar">
          <h2 className="cd-sidebar-title">COLLECTIONS</h2>

          <ul className="list-unstyled">
            {collections.map((c) => {
              const categorySlug = makeSlug(c.categoryname);

              return (
                <li key={c._id}>
                  <Link
                    to={`/collections/${categorySlug}`}
                    className={categorySlug === slug ? "active" : ""}
                  >
                    {c.categoryname}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="cd-side-block">
            <h2 className="cd-sidebar-title">SIZE</h2>

            <div className="cd-sizes">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`cd-size ${size === s ? "active" : ""}`}
                  onClick={() => setSize(size === s ? null : s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* COLOR */}
          <div className="cd-side-block">
            <h2 className="cd-sidebar-title">COLOR</h2>

            <div className="cd-colors">
              {COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  className={`cd-color ${color === c.name ? "active" : ""}`}
                  style={{ background: c.hex }}
                  title={c.name}
                  aria-label={c.name}
                  onClick={() =>
                    setColor(color === c.name ? null : c.name)
                  }
                />
              ))}
            </div>
          </div>
        </aside>

        {/* Products */}
        <section className="col-12 col-lg-9">
          <h1 className="cd-title">
            {current
              ? current.categoryname.toUpperCase()
              : "COLLECTION"}
          </h1>

          {loading ? (
            <p className="text-center py-5">
              Loading Products...
            </p>
          ) : !current ? (
            <p className="text-center py-5">
              Category not found.
            </p>
          ) : (
            <>
              {/* Toolbar */}
              <div className="cd-toolbar d-flex flex-wrap align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className={`view-btn ${view === "grid" ? "active" : ""}`}
                    onClick={() => setView("grid")}
                  >
                    <FaThLarge />
                  </button>

                  <button
                    type="button"
                    className={`view-btn ${view === "list" ? "active" : ""}`}
                    onClick={() => setView("list")}
                  >
                    <FaList />
                  </button>

                  <label className="cd-label ms-2">
                    Sort by:
                  </label>

                  <select
                    className="cd-select"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price, low to high</option>
                    <option value="price-desc">Price, high to low</option>
                    <option value="title">Alphabetically, A-Z</option>
                  </select>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <span className="cd-label">
                    {items.length} items
                  </span>

                  <label className="cd-label">Show:</label>

                  <select
                    className="cd-select cd-select-sm"
                    value={perPage}
                    onChange={(e) =>
                      setPerPage(Number(e.target.value))
                    }
                  >
                    <option value={9}>9</option>
                    <option value={12}>12</option>
                    <option value={18}>18</option>
                  </select>
                </div>
              </div>

              {/* Product Cards */}
              {visible.length === 0 ? (
                <p className="text-center py-5">
                  Aa collection ma haju koi product nathi.
                </p>
              ) : (
                <div className="row g-4">
                  {visible.map((p) => (
                    <div
                      key={p._id}
                      className={
                        view === "grid"
                          ? "col-12 col-sm-6 col-xl-4"
                          : "col-12"
                      }
                    >
                      <div
                        className={`cd-card ${view === "list" ? "list" : ""}`}
                      >
                        <Link
                          to={`/products/${p._id}`}
                          className="cd-img"
                        >
                          <img src={p.image} alt={p.name} />
                        </Link>

                        <div className="cd-info">
                          <h3 className="cd-name">
                            <Link to={`/products/${p._id}`}>
                              {p.name}
                            </Link>
                          </h3>

                          <p className="cd-price">
                            ₹{Number(p.price).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="cd-pagination">
                  {Array.from(
                    { length: totalPages },
                    (_, i) => i + 1
                  ).map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={n === page ? "active" : ""}
                      onClick={() => setPage(n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
