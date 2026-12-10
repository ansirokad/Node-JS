import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

const CATEGORIES = {
  laptop: "Laptop",
  mobile: "Mobile",
};

const EMPTY = {
  name: "",
  category: "laptop",
  price: "",
  stock: "",
  image: "",
};

const money = (v) =>
  v === "" || v === null || isNaN(Number(v))
    ? "Price"
    : Number(v).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });

const getStock = (v) => {
  if (v === "" || isNaN(Number(v))) return { label: "Stock", tone: "none" };
  const n = Number(v);
  if (n === 0) return { label: "Out of stock", tone: "out" };
  if (n <= 5) return { label: `Only ${n} left`, tone: "low" };
  return { label: `${n} in stock`, tone: "ok" };
};

export default function AddProduct({ onAdd }) {
  const [product, setProduct] = useState(EMPTY);
  const [imgFailed, setImgFailed] = useState(false);
  const [saved, setSaved] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((p) => ({ ...p, [name]: value }));
    if (name === "image") setImgFailed(false);
    setSaved("");
  };


  const [formdata, setFormdata] = useState({
    name: "",
    category: "",
    image: "",
    price: "",
    stock: ""
  })

  const stock = getStock(formdata.stock);
  const showImage = formdata.image && !imgFailed;

  const [category, setCategory] = useState([]);


  const API = "http://localhost:3000/allcategory";
  const API2 = "http://localhost:3000/addproduct"

  useEffect(() => {
    async function data() {
      const response = await axios.get(API);
      if (response.status == 200) {
        setCategory(response.data.allcategory);
      }
    }
    data();
  }, [])


  const handleSubmit = async () => {
   await axios.post(API2,formdata)
  }

  return (
    <>
      <style>{css}</style>
      <main className="ap">
        <header className="ap-head">
          <h1>Add a product</h1>
          <p>Fill in the details. The preview shows how it will look in your store.</p>
        </header>

        <div className="ap-grid">
          <form className="ap-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Product name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="e.g. Aero 14 Ultrabook"
                value={formdata.name}
                onChange={(e) => { setFormdata({ ...formdata, name: e.target.value }) }}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formdata.category}
                onChange={(e) => { setFormdata({ ...formdata, category: e.target.value }) }}
              >
                <option value="">Select a Category</option>
                {
                  category.map((element, index) => {
                    return (
                      <option key={index} value={element._id}>{element.categoryname}</option>
                    )
                  })
                }

              </select>
            </div>

            <div className="row">
              <div className="field">
                <label htmlFor="price">Price</label>
                <input
                  id="price"
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formdata.price}
                  onChange={(e) => { setFormdata({ ...formdata, price: e.target.value }) }}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="stock">Units in stock</label>
                <input
                  id="stock"
                  type="number"
                  name="stock"
                  min="0"
                  placeholder="0"
                  value={formdata.stock}
                  onChange={(e) => { setFormdata({ ...formdata, stock: e.target.value }) }}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="image">Image link</label>
              <input
                id="image"
                type="url"
                name="image"
                placeholder="https://..."
                value={formdata.image}
                onChange={(e) => { setFormdata({ ...formdata, image: e.target.value }) }}
              />
              {imgFailed && (
                <span className="hint err">
                  That link didn’t load as an image. Check the URL.
                </span>
              )}
            </div>

            <div className="actions">
              <button type="submit">Add product</button>
              <button
                type="button"
                className="ghost"
                onClick={() => {
                  setProduct(EMPTY);
                  setImgFailed(false);
                  setSaved("");
                }}
              >
                Clear form
              </button>
            </div>
            <p className="saved" role="status" aria-live="polite">
              {saved}
            </p>
          </form>

          <aside className="ap-preview" aria-label="Product preview">
            <div className="card">
              <div className="photo">
                {showImage ? (
                  <img
                    src={formdata.image}
                    alt=""
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <span>{CATEGORIES[formdata.category]} photo</span>
                )}
              </div>
              <div className="body">
                <span className="cat">{CATEGORIES[formdata.category]}</span>
                <h2 className={formdata.name ? "" : "empty"}>
                  {formdata.name || "Product name"}
                </h2>
                <div className="foot">
                  <strong className={formdata.price ? "" : "empty"}>
                    {money(formdata.price)}
                  </strong>
                  <span className={`stock ${stock.tone}`}>
                    <i /> {stock.label}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}

const css = `
.ap {
  --ink: #1b2430;
  --muted: #5f6b7a;
  --line: #d5dbe3;
  --bg: #f5f7fa;
  --panel: #ffffff;
  --accent: #1f5eff;
  --accent-ink: #ffffff;
  --ok: #167a4a;
  --low: #b45309;
  --out: #b42318;
  max-width: 980px;
  margin: 0 auto;
  padding: 32px 20px 56px;
  color: var(--ink);
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  background: var(--bg);
  min-height: 100vh;
  box-sizing: border-box;
}
.ap *, .ap *::before, .ap *::after { box-sizing: border-box; }

.ap-head h1 { margin: 0 0 6px; font-size: 1.75rem; line-height: 1.2; }
.ap-head p { margin: 0 0 28px; color: var(--muted); max-width: 60ch; }

.ap-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}
@media (max-width: 760px) {
  .ap-grid { grid-template-columns: 1fr; }
}

.ap-form {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 24px;
  display: grid;
  gap: 18px;
}

.field { display: grid; gap: 6px; border: 0; padding: 0; margin: 0; min-width: 0; }
.field label { font-size: 0.9rem; font-weight: 600; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
@media (max-width: 480px) { .row { grid-template-columns: 1fr; } }

.field input,
.field select {
  width: 100%;
  height: 44px;
  padding: 0 12px;
  font: inherit;
  color: var(--ink);
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.field input::placeholder { color: #98a2b0; }
.field input:hover,
.field select:hover { border-color: #aab4c2; }
.field input:focus-visible,
.field select:focus-visible,
.actions button:focus-visible {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(31, 94, 255, 0.25);
}

/* Custom arrow for the select */
.field select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 38px;
  cursor: pointer;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1.5l5 5 5-5' fill='none' stroke='%235f6b7a' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/></svg>");
  background-repeat: no-repeat;
  background-position: right 14px center;
}

.hint.err { font-size: 0.85rem; color: var(--out); }

.actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 4px; }
.actions button {
  height: 44px;
  padding: 0 20px;
  font: inherit;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid var(--accent);
  background: var(--accent);
  color: var(--accent-ink);
  cursor: pointer;
  transition: filter 0.15s, background 0.15s;
}
.actions button:hover { filter: brightness(1.08); }
.actions button.ghost {
  background: transparent;
  color: var(--ink);
  border-color: var(--line);
}
.actions button.ghost:hover { background: #eef1f5; filter: none; }

.saved { margin: 0; min-height: 1.2em; font-size: 0.9rem; color: var(--ok); }

/* Preview */
.ap-preview { position: sticky; top: 20px; }
@media (max-width: 760px) { .ap-preview { position: static; } }

.card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow: hidden;
}
.photo {
  aspect-ratio: 4 / 3;
  display: grid;
  place-items: center;
  background: #e8ecf2;
  color: var(--muted);
  font-size: 0.9rem;
}
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

.card .body { padding: 16px 18px 18px; display: grid; gap: 8px; }
.cat { font-size: 0.8rem; color: var(--muted); }
.card h2 { margin: 0; font-size: 1.15rem; line-height: 1.3; overflow-wrap: anywhere; }
.card h2.empty, .foot strong.empty { color: #a3adba; }

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 6px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.foot strong { font-size: 1.1rem; }

.stock { display: inline-flex; align-items: center; gap: 6px; font-size: 0.85rem; font-weight: 600; }
.stock i { width: 8px; height: 8px; border-radius: 50%; background: currentColor; display: inline-block; }
.stock.ok { color: var(--ok); }
.stock.low { color: var(--low); }
.stock.out { color: var(--out); }
.stock.none { color: #a3adba; }

@media (prefers-reduced-motion: reduce) {
  .ap * { transition: none !important; }
}
`;