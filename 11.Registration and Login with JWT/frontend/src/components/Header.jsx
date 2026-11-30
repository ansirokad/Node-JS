
import React from "react";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container">

        <a className="navbar-brand fw-bold fs-3" href="">
          <i className="bi bi-atom me-2"></i>
          MyApp
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbar">

          <ul className="navbar-nav mx-auto gap-lg-3">

            <li className="nav-item">
              <a className="nav-link active" href="">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="">
                About
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="">
                Services
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="">
                Contact
              </a>
            </li>

          </ul>

          <div className="d-flex gap-2 mt-3 mt-lg-0">

            <a href="" className="btn btn-outline-light">
              Login
            </a>

            <a href="/register" className="btn btn-light text-primary fw-semibold">
              Register
            </a>

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Header;
