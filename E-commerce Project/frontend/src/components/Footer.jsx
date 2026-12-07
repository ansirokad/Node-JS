import { useState } from "react";
import "./ui/Footer.css";

const categories = [
  "Clothing and Accessories",
  "Computers and Printers",
  "Food and Gift Baskets",
  "Furniture",
  "Gift Cards and Tickets",
  "Goods for Children",
  "Health and Beauty",
  "Home and Decor",
];

const information = [
  "About Us",
  "Catalog",
  "Contact Us",
  "Collections",
  "Password",
  "Privacy Policy",
  "Blog",
];

const myAccount = [
  "My Account",
  "Log in",
  "My Addresses",
  "My Orders",
  "Password",
  "Contact Us",
  "Latest News",
];

function FooterColumn({ title, links }) {
  return (
    <div className="col-12 col-sm-6 col-lg-3 mb-4">
      <h6 className="footer-title">{title}</h6>
      <ul className="list-unstyled footer-links">
        {links.map((text) => (
          <li key={text}>
            <a href="#">{text}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    setEmail("");
  };

  return (
    <footer className="site-footer">
      {/* Newsletter bar */}
      <div className="newsletter-bar py-3">
        <div className="container-fluid px-4 px-lg-5">
          <div className="row align-items-center g-3">
            <div className="col-12 col-lg-5 text-center">
              <h5 className="newsletter-text mb-0">
                Subscribe to our emails for coupons, deals and more
              </h5>
            </div>
            <div className="col-12 col-lg-7">
              <form className="d-flex" onSubmit={handleSubmit}>
                <input
                  type="email"
                  className="form-control newsletter-input rounded-0"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn newsletter-btn rounded-1">
                  SUBSCRIBE
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-fluid px-4 px-lg-5 footer-main">
        <div className="row">
          <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <h6 className="footer-title">About Our Company</h6>
            <p className="footer-about">
              What can be more convenient than having all the assortment of
              any-type-of-products in one place? When you don't have to dash to
              different shops looking for a specific brand, whether it is a
              bathroom cleaner or an activity tracker. All-in-one-shop, this is
              a way to save your time and money.
            </p>
          </div>

          <FooterColumn title="Categories" links={categories} />
          <FooterColumn title="Information" links={information} />
          <FooterColumn title="My Account" links={myAccount} />
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom text-center py-3">
        ©Shoprom. Powered by Shopify
      </div>
    </footer>
  );
}