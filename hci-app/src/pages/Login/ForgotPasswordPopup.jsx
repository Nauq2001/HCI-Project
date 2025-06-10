import React, { useState } from "react";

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
        <div className="fixed inset-0 flex justify-center items-center z-[999]">
            <div className="relative bg-white rounded-xl p-6 w-[90%] max-w-md text-center shadow-2xl">
                <button
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl font-bold"
                    onClick={onClose}
                    aria-label="Close"
                >
                    &times;
                </button>

                {step === "email" && (
                    <>
                        <h2 className="text-xl font-bold mb-2">Reset password</h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Enter your account email to receive a password reset link
                        </p>
                        <input
                            type="email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm mb-4"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md"
                            onClick={handleSendEmail}
                        >
                            Reset password
                        </button>
                        <label className="block text-sm mt-2">
                            <input type="checkbox" className="mr-2" /> Remember information
                        </label>
                    </>
                )}

                {step === "sent" && (
                    <>
                        <h2 className="text-xl font-bold mb-2">Check your email</h2>
                        <p className="text-sm text-gray-600 mb-4">
                            We’ve sent a password reset link to your email.
                            <br />Use the code to continue.
                        </p>
                        <button
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md"
                            onClick={() => setStep("new")}
                        >
                            Continue
                        </button>
                    </>
                )}

                {step === "new" && (
                    <>
                        <h2 className="text-xl font-bold mb-2">Enter temporary password</h2>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm mb-4"
                            placeholder="Enter the code sent to email"
                            value={enteredToken}
                            onChange={(e) => setEnteredToken(e.target.value)}
                            required
                        />
                        <button
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md"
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
                        <h2 className="text-xl font-bold mb-2">Create new password</h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Enter your new password below to complete the reset process
                        </p>

                        <input
                            type="password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm mb-2"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <div className="text-xs text-left text-gray-500 mb-2">
                            Password must contain at least 12 characters
                        </div>

                        <input
                            type="password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm mb-2"
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <div className="text-xs text-left text-gray-500 mb-2">Passwords must be identical</div>

                        <button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md"
                        >
                            Reset password
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
