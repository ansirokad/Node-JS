import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "../components/ui/Collection.css";

export default function Collection() {
  const [collections, setCollection] = useState([]);

  const API = "http://localhost:3000/allcategory";

  useEffect(() => {
    async function data() {
      const response = await axios.get(API);
      if (response.status == 200) {
        setCollection(response.data.allcategory);
      }
    }
    data();
  }, [])

  return (
    <main className="collections-page container pb-5">
      <h1 className="page-title">COLLECTIONS</h1>

      <div className="row g-4">
        {collections.map((c) => (
          <div key={c._id} className="col-6 col-md-4 col-lg-3">
            <div className="collection-card">
              <Link to={`/collections/${c.description}`} className="collection-img">
                <img src={c.image} alt={c.categoryname} />
              </Link>

              <h2 className="collection-name">
                <Link to={`/collections/${c._id}`}>{c.categoryname}</Link>
              </h2>
              <p className="collection-count">10 products</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}