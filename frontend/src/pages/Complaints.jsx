import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    issue: "",
    location: "",
  });

  // FETCH ALL COMPLAINTS
  const fetchComplaints = async () => {
    try {
      const res = await API.get("/complaints");
      setComplaints(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // LOAD DATA ON PAGE OPEN
  useEffect(() => {
    fetchComplaints();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT COMPLAINT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/complaints", formData);

      alert("Complaint Submitted Successfully ✅");

      setFormData({
        name: "",
        issue: "",
        location: "",
      });

      fetchComplaints();
    } catch (err) {
      console.log(err);
      alert("Submission Failed ❌");
    }
  };

  // DELETE COMPLAINT
  const deleteComplaint = async (id) => {
    try {
      await API.delete(`/complaints/${id}`);

      alert("Complaint Deleted ✅");

      fetchComplaints();
    } catch (err) {
      console.log(err);
      alert("Delete Failed ❌");
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        background: "#f4f7fb",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#1e293b",
        }}
      >
        Raise Complaint
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "500px",
          margin: "auto",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="issue"
          placeholder="Enter Issue"
          value={formData.issue}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="location"
          placeholder="Enter Location"
          value={formData.location}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>
          Submit Complaint
        </button>
      </form>

      {/* COMPLAINT LIST */}
      <h2
        style={{
          marginTop: "50px",
          textAlign: "center",
          color: "#1e293b",
        }}
      >
        All Complaints
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {complaints.map((item) => (
          <div
            key={item._id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0px 0px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item.name}</h3>

            <p>
              <strong>Issue:</strong> {item.issue}
            </p>

            <p>
              <strong>Location:</strong> {item.location}
            </p>

            <button
              onClick={() => deleteComplaint(item._id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer",
                marginTop: "10px",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  background: "#22c55e",
  color: "white",
  fontSize: "16px",
  cursor: "pointer",
};