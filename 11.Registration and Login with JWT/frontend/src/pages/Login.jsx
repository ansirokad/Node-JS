import { useState } from "react";
import axios from "axios";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const API = "http://localhost:3000/login";

    const handlesubmit = async (e) => {
        e.preventDefault();

        const response = await axios.get(API, {
            
        })
    }

    return (
        <>
           
            <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

                <div className="card shadow p-4" style={{ width: "400px" }}>

                    <h2 className="text-center text-primary mb-2">
                        Create Account
                    </h2>

                    <p className="text-center text-muted mb-4">
                        Register your account
                    </p>

                    <form onSubmit={handlesubmit}>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                                required
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Enter password"
                                required
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>


                        <button type="submit" className="btn btn-primary w-100">
                            Login
                        </button>

                        <p className="text-center mt-3 mb-0">
                            Already have an account?{" "}
                            <a href="/register" className="text-decoration-none">
                                Register
                            </a>
                        </p>

                    </form>
                </div>
            </div>
        </>
    )
}

export default Login;