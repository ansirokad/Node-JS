import { useState } from "react";
import axios from "axios";

function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmpsw, setConfirmpsw] = useState("");
    const [message, setMessage] = useState("");

    const API = "http://localhost:3000/register";

    const handlesubmit = async (e) => {
        e.preventDefault();
        console.log(email, password, confirmpsw);

        const response = await axios.post(API, {
            email, password, confirmpsw
        }).then().catch();

        setMessage(response.data.msg);
    }

    return (
        <>
            <section style={{ position: "absolute", top: "0", left: "40%", padding: "4px" }}>
                <h1 style={{ fontSize: "30px" }}>{message}</h1>
            </section>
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

                        <div className="mb-3">
                            <label className="form-label">Confirm Password</label>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Confirm password"
                                required
                                onChange={(e) => setConfirmpsw(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-100">
                            Register
                        </button>

                        <p className="text-center mt-3 mb-0">
                            Already have an account?{" "}
                            <a href="/login" className="text-decoration-none">
                                Login
                            </a>
                        </p>

                    </form>
                </div>
            </div>
        </>
    )
}

export default Register