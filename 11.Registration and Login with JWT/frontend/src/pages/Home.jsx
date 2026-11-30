import Header from "../components/Header"
import Footer from "../components/Footer"

function Home() {
    return (
        <>
            <Header />
            <section className="bg-primary text-white py-5">
                <div className="container py-lg-5">
                    <div className="row align-items-center">

                        <div className="col-lg-6 text-center text-lg-start">

                            <span className="badge bg-light text-primary px-3 py-2 mb-3">
                                Welcome to MyApp
                            </span>

                            <h1 className="display-4 fw-bold mb-3">
                                Create Your Account
                                <br />
                                <span className="text-warning">
                                    Start Your Journey
                                </span>
                            </h1>

                            <p className="lead text-white-50 mb-4">
                                Join our platform and explore amazing features.
                                Register today and enjoy a simple and secure
                                experience.
                            </p>

                            <div className="d-flex gap-3 justify-content-center justify-content-lg-start flex-wrap">

                                <a href="" className="btn btn-light btn-lg text-primary fw-bold">
                                    Get Started
                                    <i className="bi bi-arrow-right ms-2"></i>
                                </a>

                                <a href="" className="btn btn-outline-light btn-lg">
                                    Learn More
                                </a>

                            </div>

                        </div>

                        <div className="col-lg-6 mt-5 mt-lg-0">
                            <div className="bg-white text-primary rounded-4 shadow-lg p-5 text-center">

                                <i className="bi bi-person-circle display-1"></i>

                                <h2 className="fw-bold mt-3">
                                    Welcome Aboard!
                                </h2>

                                <p className="text-muted">
                                    Your next great experience starts here.
                                </p>

                                <div className="row mt-4">

                                    <div className="col-4">
                                        <h3 className="fw-bold">Easy</h3>
                                        <small className="text-muted">Registration</small>
                                    </div>

                                    <div className="col-4">
                                        <h3 className="fw-bold">Secure</h3>
                                        <small className="text-muted">Account</small>
                                    </div>

                                    <div className="col-4">
                                        <h3 className="fw-bold">Fast</h3>
                                        <small className="text-muted">Access</small>
                                    </div>

                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container py-5">

                <div className="text-center mb-5">
                    <h2 className="fw-bold text-primary">
                        Why Choose MyApp?
                    </h2>

                    <p className="text-muted">
                        Everything you need in one place
                    </p>
                </div>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100 text-center p-4">

                            <i className="bi bi-shield-check display-4 text-primary"></i>

                            <h4 className="fw-bold mt-3">
                                Secure
                            </h4>

                            <p className="text-muted mb-0">
                                Keep your account information protected
                                with secure access.
                            </p>

                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100 text-center p-4">

                            <i className="bi bi-lightning-charge display-4 text-primary"></i>

                            <h4 className="fw-bold mt-3">
                                Fast
                            </h4>

                            <p className="text-muted mb-0">
                                Enjoy a smooth and simple user experience
                                across the platform.
                            </p>

                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100 text-center p-4">

                            <i className="bi bi-phone display-4 text-primary"></i>

                            <h4 className="fw-bold mt-3">
                                Responsive
                            </h4>

                            <p className="text-muted mb-0">
                                Access the platform easily on mobile,
                                tablet, and desktop.
                            </p>

                        </div>
                    </div>

                </div>
            </section>
            <Footer />
        </>
    )
}

export default Home;