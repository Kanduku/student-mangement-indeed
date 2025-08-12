import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", color: "#2c3e50" }}>
        Welcome to Student Registration System
      </h2>

      <p style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
        This system allows you to register students step-by-step.  
        Follow the process below:
      </p>

      {/* Flow chart */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "30px" }}>
        <div style={{ textAlign: "center" }}>
          {/* Step 1 */}
          <Link to="/course-type" style={linkStyle}>
            <div style={boxStyle}>1️⃣ Select Course Type</div>
          </Link>
          <div style={arrowStyle}>⬇</div>

          {/* Step 2 */}
          <Link to="/courses" style={linkStyle}>
            <div style={boxStyle}>2️⃣ Select Course</div>
          </Link>
          <div style={arrowStyle}>⬇</div>

          {/* Step 3 */}
          <Link to="/course-offerings" style={linkStyle}>
            <div style={boxStyle}>3️⃣ Select Course Offering</div>
          </Link>
          <div style={arrowStyle}>⬇</div>

          {/* Step 4 */}
          <Link to="/register-student" style={linkStyle}>
            <div style={boxStyle}>4️⃣ Student Registration</div>
          </Link>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <h3>🔍 Process Details</h3>
        <ol>
          <li>
            <b>Select Course Type</b> – Choose between <i>Individual</i>, <i>Group</i>, or <i>Special</i> modes.
          </li>
          <li>
            <b>Select Course</b> – Pick the subject (e.g., Hindi, English, Math) based on the chosen course type.
          </li>
          <li>
            <b>Select Course Offering</b> – Choose the available schedule and batch for your course.
          </li>
          <li>
            <b>Student Registration</b> – Fill in student details and complete the enrollment process.
          </li>
        </ol>
      </div>
    </div>
  );
};

// Styles
const boxStyle = {
  backgroundColor: "#3498db",
  color: "#fff",
  padding: "15px 25px",
  borderRadius: "8px",
  minWidth: "250px",
  margin: "10px auto",
  fontSize: "16px",
  fontWeight: "bold",
  boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  transition: "0.3s",
};

const linkStyle = {
  textDecoration: "none",
  display: "inline-block",
};

const arrowStyle = {
  fontSize: "24px",
  margin: "5px 0",
  color: "#2c3e50",
};

export default Home;
