import React from "react";
import {
  FaTrash,
  FaRobot,
  FaMapMarkedAlt,
  FaBell,
  FaRecycle,
  FaUsers,
  FaLeaf,
  FaExclamationTriangle,
  FaChartLine,
  FaCamera,
  FaTruck,
  FaCity,
} from "react-icons/fa";

function Dashboard() {
  const cardStyle = {
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(10px)",
    padding: "25px",
    borderRadius: "22px",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.08)",
    transition: "0.4s",
    cursor: "pointer",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Poppins, sans-serif",
        background:
          "linear-gradient(135deg,#ecfeff,#f0fdf4,#eff6ff)",
      }}
    >
      <style>{`
        .card:hover{
          transform:translateY(-12px) scale(1.03);
          box-shadow:0px 20px 40px rgba(0,0,0,0.15);
        }

        .hero-img{
          animation:float 4s ease-in-out infinite;
        }

        @keyframes float{
          0%{
            transform:translateY(0px);
          }
          50%{
            transform:translateY(-15px);
          }
          100%{
            transform:translateY(0px);
          }
        }

        .buttonHover:hover{
          transform:scale(1.08);
        }

        .rotate:hover{
          transform:rotate(8deg) scale(1.1);
        }

      `}</style>

      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "35px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "45px",
              color: "#0f172a",
            }}
          >
            Smart Waste Dashboard
          </h1>

          <p
            style={{
              fontSize: "18px",
              marginTop: "10px",
              color: "#475569",
            }}
          >
            AI Powered Smart City Monitoring
          </p>
        </div>

        <div
          style={{
            background: "white",
            padding: "15px 30px",
            borderRadius: "20px",
            boxShadow: "0px 5px 20px rgba(0,0,0,0.1)",
            fontWeight: "bold",
          }}
        >
          👋 Welcome Admin
        </div>
      </div>

      {/* HERO */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#16a34a,#14532d,#0f172a)",
          color: "white",
          padding: "60px",
          borderRadius: "35px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          overflow: "hidden",
          boxShadow: "0px 20px 50px rgba(0,0,0,0.2)",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "70px",
              lineHeight: "85px",
              marginBottom: "25px",
            }}
          >
            Together For <br />
            A Cleaner City
          </h1>

          <p
            style={{
              width: "550px",
              fontSize: "22px",
              lineHeight: "38px",
              color: "#d1fae5",
            }}
          >
            AI + IoT based smart waste management
            platform for cleaner, greener and smarter cities.
          </p>

          <div
            style={{
              marginTop: "35px",
              display: "flex",
              gap: "20px",
            }}
          >
            <button
              className="buttonHover"
              style={{
                background: "white",
                color: "#15803d",
                border: "none",
                padding: "18px 35px",
                borderRadius: "15px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "0.4s",
              }}
            >
              Raise Complaint
            </button>

            <button
              className="buttonHover"
              style={{
                background: "#22c55e",
                color: "white",
                border: "none",
                padding: "18px 35px",
                borderRadius: "15px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "0.4s",
              }}
            >
              Emergency Alert
            </button>
          </div>
        </div>

        <img
          className="hero-img"
          src="https://images.unsplash.com/photo-1621451537084-482c73073a0f?q=80&w=1200&auto=format&fit=crop"
          alt="smart city"
          style={{
            width: "480px",
            height: "340px",
            objectFit: "cover",
            borderRadius: "30px",
            border: "5px solid rgba(255,255,255,0.3)",
            boxShadow: "0px 20px 40px rgba(0,0,0,0.3)",
          }}
        />

      </div>

      {/* STATS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "35px",
        }}
      >
        {[
          {
            icon: <FaTrash size={40} color="green" />,
            title: "1287",
            text: "Total Complaints",
          },
          {
            icon: <FaRobot size={40} color="blue" />,
            title: "1123",
            text: "AI Resolved",
          },
          {
            icon: <FaBell size={40} color="orange" />,
            title: "164",
            text: "Pending Alerts",
          },
          {
            icon: <FaLeaf size={40} color="green" />,
            title: "87%",
            text: "Cleanliness Score",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="card"
            style={cardStyle}
          >
            <div className="rotate">{item.icon}</div>

            <h1
              style={{
                marginTop: "20px",
                fontSize: "40px",
              }}
            >
              {item.title}
            </h1>

            <p
              style={{
                marginTop: "10px",
                color: "#64748b",
              }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {/* FEATURES */}

      <h1
        style={{
          marginTop: "60px",
          marginBottom: "25px",
          fontSize: "38px",
        }}
      >
        Smart Features
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        {[
          {
            icon: <FaMapMarkedAlt size={35} color="green" />,
            title: "GPS Tracking",
            text: "Track garbage trucks",
          },
          {
            icon: <FaRobot size={35} color="purple" />,
            title: "AI Prediction",
            text: "Predict overflow areas",
          },
          {
            icon: <FaRecycle size={35} color="blue" />,
            title: "Recycling",
            text: "Waste recycle management",
          },
          {
            icon: <FaBell size={35} color="orange" />,
            title: "SMS Alerts",
            text: "Automatic notifications",
          },
          {
            icon: <FaLeaf size={35} color="green" />,
            title: "Air Pollution",
            text: "Monitor air quality",
          },
          {
            icon: <FaRobot size={35} color="red" />,
            title: "IoT Sensors",
            text: "Monitor smell & gas",
          },
          {
            icon: (
              <FaExclamationTriangle
                size={35}
                color="red"
              />
            ),
            title: "Emergency",
            text: "Quick emergency service",
          },
          {
            icon: <FaUsers size={35} color="teal" />,
            title: "Citizen Rewards",
            text: "Reward points system",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="card"
            style={cardStyle}
          >
            <div className="rotate">{item.icon}</div>

            <h3 style={{ marginTop: "18px" }}>
              {item.title}
            </h3>

            <p
              style={{
                marginTop: "10px",
                color: "#64748b",
              }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {/* ANALYTICS */}

      <h1
        style={{
          marginTop: "60px",
          marginBottom: "25px",
          fontSize: "38px",
        }}
      >
        AI Analytics
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
        }}
      >
        <div
          className="card"
          style={{
            background:
              "linear-gradient(135deg,#16a34a,#14532d)",
            color: "white",
            padding: "35px",
            borderRadius: "25px",
          }}
        >
          <FaChartLine size={45} />

          <h1
            style={{
              fontSize: "70px",
              marginTop: "20px",
            }}
          >
            92%
          </h1>

          <p>City Cleanliness Score</p>
        </div>

        <div className="card" style={cardStyle}>
          <FaTruck size={45} color="orange" />

          <h2 style={{ marginTop: "20px" }}>
            Truck Monitoring
          </h2>

          <p style={{ marginTop: "15px" }}>
            Active Trucks : 57
          </p>

          <p>Fuel Efficiency : 82%</p>

          <p>Optimized Routes : 93%</p>
        </div>

        <div
          className="card"
          style={{
            background: "#0f172a",
            color: "white",
            padding: "35px",
            borderRadius: "25px",
          }}
        >
          <FaCamera size={45} color="#22c55e" />

          <h2 style={{ marginTop: "20px" }}>
            AI CCTV Detection
          </h2>

          <p style={{ marginTop: "15px" }}>
            Overflow Alerts : 12
          </p>

          <p>Fine Generated : ₹12,000</p>

          <p>Accuracy : 94%</p>
        </div>
      </div>

      {/* FOOTER */}

      <div
        style={{
          marginTop: "70px",
          background: "#0f172a",
          color: "white",
          padding: "50px",
          borderRadius: "30px",
        }}
      >
        <h1 style={{ color: "#22c55e" }}>
          CleanCity AI
        </h1>

        <p
          style={{
            marginTop: "15px",
            color: "#cbd5e1",
            fontSize: "18px",
          }}
        >
          AI powered smart waste management ecosystem
          for future smart cities.
        </p>

        <hr
          style={{
            marginTop: "30px",
            border: "1px solid #334155",
          }}
        />

        <p
          style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#94a3b8",
          }}
        >
          © 2026 CleanCity AI — Smart India Project
        </p>
      </div>
    </div>
  );
}

export default Dashboard;