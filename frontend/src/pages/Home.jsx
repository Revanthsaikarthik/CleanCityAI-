import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* HERO SECTION */}
      <div className="bg-linear-to-r from-green-400 to-blue-500 text-white py-20 text-center">
        <h1 className="text-6xl font-bold mb-4">
          CleanCity AI 🌍
        </h1>

        <p className="text-2xl">
          Smart Waste Management System
        </p>
      </div>

      {/* SMART FEATURES */}
      <div className="py-16 px-6 bg-blue-50">

        <h1 className="text-5xl font-bold text-gray-800 mb-10">
          Smart Features
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* GPS */}
          <div
            onClick={() => alert("GPS Tracking Coming Soon 🚀")}
            className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
          >
            <h2 className="text-2xl font-bold mb-3">
              📍 GPS Tracking
            </h2>

            <p className="text-gray-600">
              Track garbage trucks
            </p>
          </div>

          {/* AI Prediction */}
          <div
            onClick={() => alert("AI Prediction Coming Soon 🤖")}
            className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
          >
            <h2 className="text-2xl font-bold mb-3">
              🤖 AI Prediction
            </h2>

            <p className="text-gray-600">
              Predict overflow areas
            </p>
          </div>

          {/* Recycling */}
          <div
            onClick={() => alert("Recycling Feature Coming Soon ♻️")}
            className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
          >
            <h2 className="text-2xl font-bold mb-3">
              ♻️ Recycling
            </h2>

            <p className="text-gray-600">
              Waste recycle management
            </p>
          </div>

          {/* SMS Alerts */}
          <div
            onClick={() => alert("SMS Alerts Coming Soon 🔔")}
            className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
          >
            <h2 className="text-2xl font-bold mb-3">
              🔔 SMS Alerts
            </h2>

            <p className="text-gray-600">
              Automatic notifications
            </p>
          </div>

          {/* Air Pollution */}
          <div
            onClick={() => alert("Air Pollution Monitor Coming Soon 🌿")}
            className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
          >
            <h2 className="text-2xl font-bold mb-3">
              🌿 Air Pollution
            </h2>

            <p className="text-gray-600">
              Monitor air quality
            </p>
          </div>

          {/* IoT Sensors */}
          <div
            onClick={() => alert("IoT Sensors Coming Soon 📡")}
            className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
          >
            <h2 className="text-2xl font-bold mb-3">
              📡 IoT Sensors
            </h2>

            <p className="text-gray-600">
              Monitor smell & gas
            </p>
          </div>

          {/* Emergency */}
          <div
            onClick={() => alert("Emergency Service Coming Soon 🚨")}
            className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
          >
            <h2 className="text-2xl font-bold mb-3">
              🚨 Emergency
            </h2>

            <p className="text-gray-600">
              Quick emergency service
            </p>
          </div>

          {/* Citizen Rewards */}
          <div
            onClick={() => alert("Citizen Rewards Coming Soon 🏆")}
            className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
          >
            <h2 className="text-2xl font-bold mb-3">
              🏆 Citizen Rewards
            </h2>

            <p className="text-gray-600">
              Reward points system
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}