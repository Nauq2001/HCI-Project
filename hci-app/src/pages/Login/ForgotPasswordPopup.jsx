// File: ForgotPasswordPopup.jsx (local logic)

import React, { useState } from "react";
import "./ForgotPasswordPopup.css";

export default function ForgotPasswordPopup({ onClose }) {
    const [step, setStep] = useState("email");
    const [email, setEmail] = useState("");
    const [tempToken, setTempToken] = useState("");
    const [enteredToken, setEnteredToken] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSendEmail = () => {
        if (email !== "admin@example.com") {
            alert("Email not found!");
            return;
        }
        const generated = Math.random().toString(36).substring(2, 10).toUpperCase();
        setTempToken(generated);
        localStorage.setItem("resetToken", generated);
        alert("Temporary password sent to email (demo): " + generated);
        setStep("sent");
    };

    const handleCreatePassword = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        localStorage.setItem("adminPassword", password);
        alert("✅ Password successfully changed!");
        onClose();
    };

    return (
        <div className="popup-overlay">
            <div className="popup-box">
                {step === "email" && (
                    <>
                        <h2>Reset password</h2>
                        <p>Enter your account email to receive a password reset link</p>
                        <input
                            type="email"
                            className="popup-input"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button className="popup-button" onClick={handleSendEmail}>
                            Reset password
                        </button>
                        <label className="remember">
                            <input type="checkbox" /> Remember information
                        </label>
                    </>
                )}

                {step === "sent" && (
                    <>
                        <h2>Check your email</h2>
                        <p>We’ve sent a password reset link to your email.<br />Use the code to continue.</p>
                        <button className="popup-button" onClick={() => setStep("new")}>
                            Continue
                        </button>
                    </>
                )}

                {step === "new" && (
                    <>
                        <h2>Enter temporary password</h2>
                        <input
                            type="text"
                            className="popup-input"
                            placeholder="Enter the code sent to email"
                            value={enteredToken}
                            onChange={(e) => setEnteredToken(e.target.value)}
                            required
                        />
                        <button
                            className="popup-button"
                            onClick={() => {
                                if (enteredToken !== localStorage.getItem("resetToken")) {
                                    alert("Invalid temporary password!");
                                } else {
                                    setStep("reset");
                                }
                            }}
                        >
                            Verify
                        </button>
                    </>
                )}

                {step === "reset" && (
                    <form onSubmit={handleCreatePassword}>
                        <h2>Create new password</h2>
                        <p>Enter your new password below to complete the reset process</p>

                        <input
                            type="password"
                            className="popup-input"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <div className="hint">Password must contain at least 12 characters</div>

                        <input
                            type="password"
                            className="popup-input"
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <div className="hint">Passwords must be identical</div>

                        <button type="submit" className="popup-button">
                            Reset password
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
