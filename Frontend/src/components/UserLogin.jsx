import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserLogin() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!mobileNumber) {
      setMessage("Please enter your mobile number");
      return;
    }

    try {
      const response = await fetch("http://localhost:8006/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobileNumber }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);

        navigate("/Layout");
      } else {
        setMessage(data.message || "Something went wrong");
      }
    } catch (error) {
      setMessage("Server error: " + error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-row bg-[#FAFAFA] p-2 md:p-3">
      <div
        className="hidden md:flex flex-1 flex-col justify-end text-white rounded-xl mx-2"
        style={{
          backgroundImage: "url('/frontphoto.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          boxShadow: "inset 0 0 0 1200px rgba(0,0,0,0.35)",
        }}
      >
        <div className="max-w-lg mb-10 ml-10">
          <h1 className="text-4xl font-bold mb-4 leading-snug">
            Welcome to Ladnun
            <br />
            Yogshem Varsh 2026
          </h1>
          <p className="text-sm text-gray-200">
            Discover the heart of Jain heritage in Ladnun. Connect, explore, and
            cherish every sacred moment.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center mx-2">
        <div
          className="bg-white rounded-2xl p-12 w-full max-w-lg"
          style={{
            boxShadow: "0 -6px 20px rgba(0,0,0,0.15)",
          }}
        >
          <h2
            className="text-center mb-8"
            style={{
              fontFamily: "'Quicksand Variable', sans-serif",
              color: "#E58D00",
              fontWeight: 600,
              fontSize: "48px",
              lineHeight: "48px",
            }}
          >
            Jai Jinendra!
          </h2>

          <h3
            className="text-center mb-8"
            style={{
              fontFamily: "'Quicksand Variable', sans-serif",
              fontWeight: 700,
              fontSize: "48px",
              lineHeight: "58px",
            }}
          >
            Welcome to Jain Vishva Bharti!
          </h3>

          <p className="text-sm text-gray-500 text-center mb-8">
            Enter your mobile number to access your account
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center gap-3 border border-gray-200 rounded-full px-4 py-2">
              <span className="flex items-center gap-1 text-gray-600">
                🇮🇳 +91
              </span>
              <input
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="Mobile Number"
                required
                className="flex-1 outline-none text-sm"
              />
            </div>

            <p className="text-[11px] text-gray-400">
              You will receive an SMS verification that may apply message and
              data rates.
            </p>

            <button
              type="submit"
              className="w-full bg-yellow-500 text-white py-2 rounded-full hover:bg-yellow-600 transition font-medium"
            >
              Sign In
            </button>

            <p className="text-center">
              <button
                type="button"
                className="w-full py-2 rounded-lg font-medium"
                style={{
                  fontFamily: "Open Sans, sans-serif",

                  color: "#D18D2F",
                }}
              >
                Forget Password?
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
