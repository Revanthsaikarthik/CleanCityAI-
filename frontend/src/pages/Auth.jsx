import React, { useState } from "react";
import axios from "axios";

function Auth() {

  const [isLogin, setIsLogin] =
    useState(true);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async () => {

    try {

      if (isLogin) {

        const res = await axios.post(
          "http://localhost:5000/login",
          {
            email,
            password,
          }
        );

        alert(res.data.message);

        if (res.data.token) {

          localStorage.setItem(
            "token",
            res.data.token
          );

          window.location.href =
            "/dashboard";

        }

      } else {

        const res = await axios.post(
          "http://localhost:5000/register",
          {
            name,
            email,
            password,
          }
        );

        alert(res.data.message);

      }

    } catch (err) {

      console.log(err);

      alert("Authentication Failed ❌");

    }

  };

  return (

    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(to right, #16a34a, #14532d)",
      }}
    >

      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          width: "400px",
          boxShadow:
            "0px 10px 30px rgba(0,0,0,0.2)",
        }}
      >

        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#16a34a",
          }}
        >
          CleanCity AI
        </h1>

        {!isLogin && (

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            style={inputStyle}
          />

        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={inputStyle}
        />

        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "15px",
            background: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "18px",
            cursor: "pointer",
            marginTop: "15px",
          }}
        >
          {isLogin
            ? "Login"
            : "Register"}
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            cursor: "pointer",
            color: "#16a34a",
          }}
          onClick={() =>
            setIsLogin(!isLogin)
          }
        >
          {isLogin
            ? "Create New Account"
            : "Already Have Account?"}
        </p>

      </div>

    </div>

  );

}

const inputStyle = {

  width: "100%",

  padding: "15px",

  marginBottom: "15px",

  borderRadius: "10px",

  border: "1px solid #ccc",

  fontSize: "16px",

};

export default Auth;