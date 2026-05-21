import React, { useState } from "react";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

import { auth } from "../firebase";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");

  const [otp, setOtp] = useState("");

  // LOGIN
  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful");
    } catch (error) {
      alert(error.message);
    }
  };

  // SIGNUP
  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup Successful");
    } catch (error) {
      alert(error.message);
    }
  };

  // SEND OTP
  const sendOTP = async () => {
    try {

      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
        }
      );

      const appVerifier = window.recaptchaVerifier;

      const fullPhone = countryCode + phone;

      const confirmationResult = await signInWithPhoneNumber(
        auth,
        fullPhone,
        appVerifier
      );

      window.confirmationResult = confirmationResult;

      alert("OTP Sent Successfully");

    } catch (error) {
      alert(error.message);
    }
  };

  // VERIFY OTP
  const verifyOTP = async () => {
    try {

      await window.confirmationResult.confirm(otp);

      alert("Phone Login Successful");

    } catch (error) {
      alert("Invalid OTP");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop')",
      }}
    >

      <div className="bg-black/40 backdrop-blur-lg p-10 rounded-3xl w-[430px] shadow-2xl border border-white/20">

        {/* TITLE */}
        <h1 className="text-5xl font-bold text-white text-center mb-3">
          CleanCity AI
        </h1>

        <p className="text-gray-200 text-center mb-8">
          Smart Waste Management & Eco Monitoring Platform
        </p>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 mb-5 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 mb-5 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* BUTTONS */}
        <div className="flex gap-4 mb-6">

          <button
            onClick={login}
            className="w-full bg-green-400 hover:bg-green-500 text-black font-bold py-3 rounded-xl"
          >
            Login
          </button>

          <button
            onClick={signup}
            className="w-full bg-cyan-400 hover:bg-cyan-500 text-black font-bold py-3 rounded-xl"
          >
            Signup
          </button>

        </div>

        {/* OTP TITLE */}
        <p className="text-center text-white font-semibold mb-4">
          OR CONTINUE WITH OTP
        </p>

        {/* PHONE SECTION */}
        <div className="flex gap-2 mb-4">

          <select
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="bg-white/20 text-white px-3 rounded-xl outline-none w-[130px]"
          >
            <option value="+91">🇮🇳 +91</option>
            <option value="+1">🇺🇸 +1</option>
            <option value="+44">🇬🇧 +44</option>
            <option value="+971">🇦🇪 +971</option>
            <option value="+61">🇦🇺 +61</option>
            <option value="+81">🇯🇵 +81</option>
            <option value="+49">🇩🇪 +49</option>
            <option value="+33">🇫🇷 +33</option>
            <option value="+65">🇸🇬 +65</option>
            <option value="+86">🇨🇳 +86</option>
          </select>

          <input
            type="tel"
            placeholder="Enter phone number"
            className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

        </div>

        {/* SEND OTP */}
        <button
          onClick={sendOTP}
          className="w-full bg-pink-400 hover:bg-pink-500 text-black font-bold py-3 rounded-xl mb-4"
        >
          Send OTP
        </button>

        {/* OTP INPUT */}
        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 mb-4 outline-none"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        {/* VERIFY BUTTON */}
        <button
          onClick={verifyOTP}
          className="w-full bg-yellow-300 hover:bg-yellow-400 text-black font-bold py-3 rounded-xl"
        >
          Verify OTP
        </button>

        {/* RECAPTCHA */}
        <div id="recaptcha-container"></div>

        {/* FOOTER */}
        <p className="text-center text-gray-300 text-sm mt-8">
          AI Powered • Firebase Secured • Startup Ready
        </p>

      </div>
    </div>
  );
};

export default Login;