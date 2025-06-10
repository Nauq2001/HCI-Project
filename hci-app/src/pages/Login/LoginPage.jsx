import React, { useEffect, useState } from "react";
import doctor from "../../assets/Doctor.png";
import logo from "../../assets/logo.png";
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
        <div className="bg-[#f4f8ff] flex justify-center w-full min-h-screen items-center">
            <div className="relative bg-[#f4f8ff] w-[1440px] h-[979px]">
                <div className="absolute top-[25px] left-[15px] bg-[#f4f8ff] w-[871px] h-[928px] rounded-[40px]">
                    <div className="absolute top-[19px] left-[44px] w-[456px] h-[67px]">
                        <div className="absolute top-[22px] left-[77px] text-[40px] font-semibold text-black text-center w-[377px] whitespace-nowrap font-inter">
                            Medical Dashboard
                        </div>
                        <img className="absolute top-0 left-0 w-[72px] h-[67px] object-cover" src={logo} alt="Logo" />
                    </div>

                    <div className="absolute top-[98px] left-[53px] w-[774px] h-[780px] rounded-[40px] bg-[#f4f8ff] shadow-md">
                        <form onSubmit={handleLogin} className="relative">
                            <div className="absolute top-[49px] left-[102px] w-[415px] h-[118px]">
                                <div className="text-[40px] font-black text-black">Log In</div>
                                <p className="text-[24px] font-bold text-black opacity-40 mt-2">
                                    please enter your account details to our platform
                                </p>
                            </div>

                            <div className="absolute top-[228px] left-[102px] w-[413px]">
                                <label className="text-[24px] font-black text-black block font-mulish">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="mt-2 w-full h-[42px] border border-[#4185e5] rounded-[10px] px-3 py-2 text-[18px] font-inter focus:outline-none focus:border-[#1266de] focus:shadow-md"
                                    placeholder="example@gmail.com"
                                    required
                                />
                            </div>

                            <div className="absolute top-[350px] left-[102px] w-[411px]">
                                <label className="text-[24px] font-bold text-black">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="mt-2 w-full h-[42px] border border-[#4185e5] rounded-[10px] px-3 py-2 text-[18px] font-inter focus:outline-none focus:border-[#1266de] focus:shadow-md"
                                    placeholder="***********************"
                                    required
                                />
                            </div>

                            <button
                                type="button"
                                className="absolute top-[459px] left-[63px] text-[#1266de] underline text-[16px] font-bold hover:text-[#0b4cb8]"
                                onClick={() => setShowPopup(true)}
                            >
                                Forgot password ?
                            </button>

                            <div className="absolute top-[524px] left-[236px] w-[255px] h-[71px]">
                                <button
                                    type="submit"
                                    className="w-full h-full bg-[#1266de] rounded-[40px] shadow-lg hover:bg-[#0f54c4] text-white text-[36px] font-semibold"
                                >
                                    Log In
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <img className="absolute top-[24px] left-[904px] w-[518px] h-[929px] object-cover" src={doctor} alt="Doctor" />
            </div>

            {showPopup && <ForgotPasswordPopup onClose={() => setShowPopup(false)} />}
        </div>
    );
};

export default LoginPage;
