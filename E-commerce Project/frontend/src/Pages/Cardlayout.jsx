import { useState, useMemo, useEffect } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { FaThLarge, FaList } from "react-icons/fa";
import "../components/ui/Cardlayout.css";
import axios from "axios";

// Sidebar na collections
const collections = [
  { slug: "clothing-and-accessories", title: "Clothing and Accessories" },
  { slug: "computers-and-printers", title: "Computers and Printers" },
  { slug: "food-and-gift-baskets", title: "Food and Gift Baskets" },
  { slug: "furniture", title: "Furniture" },
  { slug: "gift-cards-and-tickets", title: "Gift Cards and Tickets" },
  { slug: "goods-for-children", title: "Goods for Children" },
  { slug: "health-and-beauty", title: "Health and Beauty" },
  { slug: "home-and-decor", title: "Home and Decor" },
];

// data = App.jsx mathi aavelo products no array
export default function Cardlayout({ data = [] , title = ""}) {
  const params = useParams();
  const location = useLocation();

  // slug: :slug route hoy to params mathi, nahitar URL na chhella bhag mathi
  const slug = params.slug || location.pathname.split("/").filter(Boolean).pop();

  const [view, setView] = useState("grid"); // grid | list
  const [sort, setSort] = useState("featured");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);

  const current = collections.find((c) => c.slug === slug);

  // Collection, sort ke show badlay to pehla page par aavo
  useEffect(() => {
    setPage(1);
  }, [slug, perPage, sort]);

  const items = useMemo(() => {
    const list = [...data];
    if (sort === "price-asc") return list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return list.sort((a, b) => b.price - a.price);
    if (sort === "title") return list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [data, sort]);

  const totalPages = Math.max(Math.ceil(items.length / perPage), 1);
  const visible = items.slice((page - 1) * perPage, page * perPage);






const [alldata,setAlldata] = useState([]);
const API = "http://localhost:3000/getproducts"

    useEffect(() => {

      async function data() {
        const response = await axios.get(API);
        if (response.status == 200) {
          setAlldata(response.data.allProducts);
        }
      }
      data();
    }, [])

const handleLogic = ()=>{
  const title = "Goods for Children";
  const filterdata = alldata.filter((products)=>{
    return products.category.categoryname == title
  });
  console.log(filterdata)
  
}

useEffect (()=>{
  handleLogic();
},[])

  return (
    <main className="cd-page container-fluid px-3 px-lg-5 pb-5">
      <div className="row">
        {/* Sidebar */}
        <aside className="col-12 col-lg-3 cd-sidebar">
          <h2 className="cd-sidebar-title">COLLECTIONS</h2>
          <ul className="list-unstyled">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link
                  to={`/collections/${c.slug}`}
                  className={c.slug === slug ? "active" : ""}
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Content */}
        <section className="col-12 col-lg-9">
          <h1 className="cd-title">
            {current ? current.title.toUpperCase() : "COLLECTION"}
          </h1>

          {/* Toolbar */}
          <div className="cd-toolbar d-flex flex-wrap align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-3">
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

              <label className="cd-label ms-2">Sort by:</label>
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
              <span className="cd-label">{items.length} items</span>
              <label className="cd-label">Show:</label>
              <select
                className="cd-select cd-select-sm"
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
              >
                <option value={9}>9</option>
                <option value={12}>12</option>
                <option value={18}>18</option>
              </select>
            </div>
          </div>

          {/* Product cards */}
          {visible.length === 0 ? (
            <p className="text-center py-5">Aa collection ma haju koi product nathi.</p>
          ) : (
            <div className="row g-4">
              {visible.map((p) => (
                <div
                  key={p.id}
                  className={view === "grid" ? "col-12 col-sm-6 col-xl-4" : "col-12"}
                >
                  <div className={`cd-card ${view === "list" ? "list" : ""}`}>
                    <Link to={`/products/${p.id}`} className="cd-img">
                      <img src={p.image} alt={p.title} />
                    </Link>

                    <div className="cd-info">
                      <h3 className="cd-name">
                        <Link to={`/products/${p.id}`}>{p.title}</Link>
                      </h3>
                      <p className="cd-price">${p.price.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="cd-pagination">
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
            </div>
          )}
        </section>
      </div>
    </main>
  );
}