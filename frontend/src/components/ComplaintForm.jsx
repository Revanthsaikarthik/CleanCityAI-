import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

function ComplaintList() {

  const [complaints, setComplaints] =
    useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/complaints"
          );

        setComplaints(res.data);

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div
      style={{
        marginTop: "50px",
      }}
    >

      <h1
        style={{
          marginBottom: "20px",
        }}
      >
        Live Complaints
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(3, 1fr)",
          gap: "20px",
        }}
      >

        {complaints.map(
          (item, index) => (

            <div
              key={index}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "20px",
                boxShadow:
                  "0px 4px 10px rgba(0,0,0,0.1)",
              }}
            >

              <img
                src={`http://localhost:5000/uploads/${item.image}`}
                alt="complaint"
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "15px",
                }}
              />

              <h2
                style={{
                  marginTop: "15px",
                }}
              >
                {item.name}
              </h2>

              <p>
                📍 {item.location}
              </p>

              <p>
                📝 {item.description}
              </p>

            </div>

          )
        )}

      </div>

    </div>

  );
}

export default ComplaintList;