
import "./ui/Category.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Category() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/allcategory")
      .then((res) => {
        setCategories(res.data.allcategory);
      })
      .catch((err) => {
        console.log("Category Fetch Error:", err);
      });
  }, []);

  return (
    <section className="categories container-fluid px-3 px-lg-4 py-4">
      <div className="row gy-4">

        {categories.slice(0, 6).map((cat) => (
          <div key={cat._id} className="col-12 col-md-6 col-xl-4">
            <div className="cat-card d-flex">

              <img
                src={cat.image}
                alt={cat.categoryname}
                className="cat-img"
              />

              <div className="cat-content">
                <ul className="list-unstyled mb-0">
                  <li>
                    <a href="#">{cat.categoryname}</a>
                  </li>
                  <li>
                    <span>{cat.description}</span>
                  </li>
                </ul>

                <Link to="/collections" className="cat-see-all">
                  See All
                </Link>
              </div>

            </div>
          </div>
        ))}

      </div>

      <div className="text-center mt-5">
        <Link to="/collections" className="btn cat-btn">
          SEE ALL CATEGORIES
        </Link>
      </div>
    </section>
  );
}
