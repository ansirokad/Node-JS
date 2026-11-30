
import React from "react";

function Footer() {
  return (
    <footer className="bg-primary text-white pt-4 pb-3 mt-auto">

      <div className="container">

        <div className="row text-center text-md-start">

          <div className="col-md-4 mb-3">
            <h4 className="fw-bold">
              <i className="bi bi-atom me-2"></i>
              MyApp
            </h4>

            <p className="text-white-50">
              Create your account and get started
              with our platform.
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Quick Links</h5>

            <ul className="list-unstyled">
              <li>
                <a href="" className="text-white text-decoration-none">
                  Home
                </a>
              </li>

              <li>
                <a href="" className="text-white text-decoration-none">
                  About
                </a>
              </li>

              <li>
                <a href="" className="text-white text-decoration-none">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Follow Us</h5>

            <div className="d-flex justify-content-center justify-content-md-start gap-3">

              <a href="#" className="text-white fs-4">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#" className="text-white fs-4">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#" className="text-white fs-4">
                <i className="bi bi-github"></i>
              </a>

              <a href="#" className="text-white fs-4">
                <i className="bi bi-linkedin"></i>
              </a>

            </div>
          </div>

        </div>

        <hr className="border-white opacity-50" />

        <div className="text-center">
          <p className="mb-0 text-white-50">
            © 2026 MyApp. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
