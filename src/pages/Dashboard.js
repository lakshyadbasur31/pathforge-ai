import React, { useState } from "react";

import Roadmap from "./Roadmap";
import Chatbot from "./Chatbot";
import Planner from "./Planner";
import ResumeAnalyzer from "./ResumeAnalyzer";

function Dashboard({ user }) {

  const [active, setActive] = useState("home");

  return (
    <div style={styles.container}>

      <h1>Welcome, {user} 👋</h1>
      <h2 style={styles.subheading}>Everything in one place</h2>

      {/* HOME CARDS */}
      {active === "home" && (
        <div style={styles.grid}>

          <div style={styles.card} onClick={() => setActive("roadmap")}>
            <h3>📘 Learning Roadmap</h3>
            <p>Generate structured learning paths instantly.</p>
          </div>

          <div style={styles.card} onClick={() => setActive("planner")}>
            <h3>📅 Daily Planner</h3>
            <p>Track your daily progress and stay consistent.</p>
          </div>

          <div style={styles.card} onClick={() => setActive("chatbot")}>
            <h3>🤖 AI Tutor Chatbot</h3>
            <p>Ask questions and get smart guidance.</p>
          </div>

          <div style={styles.card} onClick={() => setActive("resume")}>
            <h3>📄 Resume Analyzer</h3>
            <p>Find skill gaps and improve your resume.</p>
          </div>

        </div>
      )}

      {/* FEATURE PAGES */}
      {active !== "home" && (
        <div style={styles.pageContainer}>

          <button onClick={() => setActive("home")} style={styles.backBtn}>
            ⬅ Back to Dashboard
          </button>

          {active === "roadmap" && <Roadmap />}
          {active === "planner" && <Planner />}
          {active === "chatbot" && <Chatbot />}
          {active === "resume" && <ResumeAnalyzer />}

        </div>
      )}

    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    minHeight: "100vh",
    background: "#f6f7fb"
  },

  subheading: {
    color: "#666",
    marginBottom: "30px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    cursor: "pointer",
    transition: "transform 0.2s ease"
  },

  pageContainer: {
    marginTop: "20px"
  },

  backBtn: {
    marginBottom: "20px",
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    background: "#4f46e5",
    color: "white",
    cursor: "pointer"
  }
};

export default Dashboard;