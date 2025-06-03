import React, { useEffect, useState } from "react";
import doctor from "../../assets/Doctor.png";
import logo from "../../assets/logo.png";
import "./style.css";
import ForgotPasswordPopup from "./ForgotPasswordPopup";

const LoginPage = () => {
    const [showPopup, setShowPopup] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (!localStorage.getItem("adminPassword")) {
            localStorage.setItem("adminPassword", "admin123");
        }
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();
        const savedPassword = localStorage.getItem("adminPassword");

        if (email === "admin@example.com" && password === savedPassword) {
            alert("✅ Login success!");
        } else {
            alert("❌ Login failed: Invalid credentials");
        }
    };

    return (
        <div className="login">
            <div className="div">
                <div className="overlap">
                    <div className="group-logo">
                        <div className="text-wrapper">Medical Dashboard</div>
                        <img className="logo" alt="Logo" src={logo} />
                    </div>

                    <div className="overlap-group">
                        <form onSubmit={handleLogin}>
                            <div className="log-in-title">
                                <div className="text-wrapper-2">Log In</div>
                                <p className="p">please enter your account details to our platform</p>
                            </div>

                            <div className="email">
                                <div className="text-wrapper-3">Email</div>
                                <div className="group">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="email-input-box interactive-input"
                                        placeholder="example@gmail.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="password">
                                <div className="text-wrapper-5">Password</div>
                                <div className="overlap-group-wrapper">
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="password-input-box interactive-input"
                                        placeholder="***********************"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="button"
                                className="text-wrapper-6 interactive-link"
                                onClick={() => setShowPopup(true)}
                            >
                                Forgot password ?
                            </button>

                            <div className="log-in-account">
                                <div className="overlap-2">
                                    <button type="submit" className="log-in-button interactive-button">
                                        <span className="text-wrapper-7">Log In</span>
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <img className="doctor" alt="Doctor" src={doctor} />
            </div>

            {showPopup && <ForgotPasswordPopup onClose={() => setShowPopup(false)} />}
        </div>
    );
};

export default LoginPage;
