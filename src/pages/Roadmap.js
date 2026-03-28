import React, { useState, useEffect } from "react";

function Roadmap({ goBack }) {
  const [skill, setSkill] = useState("");
  const [roadmap, setRoadmap] = useState([]);
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(false);

  // 🔥 LOAD SAVED DATA ON START
  useEffect(() => {
    const savedRoadmap = JSON.parse(localStorage.getItem("roadmap"));
    const savedProgress = JSON.parse(localStorage.getItem("progress"));

    if (savedRoadmap) setRoadmap(savedRoadmap);
    if (savedProgress) setProgress(savedProgress);
  }, []);

  // 🔥 GENERATE ROADMAP FROM SERVER
  const generateRoadmap = async () => {
    if (!skill.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/roadmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ skill }),
      });

      const data = await res.json();

      const steps = data.roadmap
        .split("\n")
        .filter((line) => line.trim() !== "");

      setRoadmap(steps);

      // 🔥 SAVE ROADMAP
      localStorage.setItem("roadmap", JSON.stringify(steps));
      localStorage.setItem("progress", JSON.stringify({}));
      setProgress({});

    } catch (err) {
      setRoadmap(["Error generating roadmap 😢"]);
    }

    setLoading(false);
  };

  // 🔥 HANDLE CHECKBOX CLICK
  const toggleStep = (index) => {
    const updated = {
      ...progress,
      [index]: !progress[index],
    };

    setProgress(updated);
    localStorage.setItem("progress", JSON.stringify(updated));
  };

  // 🔥 CALCULATE PROGRESS
  const completed = Object.values(progress).filter((v) => v).length;
  const total = roadmap.length;
  const percent = total ? (completed / total) * 100 : 0;

  // 🔥 FIND NEXT STEP
  const nextStep = roadmap.findIndex((_, i) => !progress[i]);

  return (
    <div style={styles.container}>
      

      <h2>📘 AI Roadmap Generator</h2>

      {/* INPUT */}
      <div style={styles.inputBox}>
        <input
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          placeholder="Enter skill (e.g. Web Dev)"
          style={styles.input}
        />
        <button onClick={generateRoadmap} style={styles.button}>
          Generate
        </button>
      </div>

      {loading && <p>Generating roadmap...</p>}

      {/* 🔥 RESUME INFO */}
      {roadmap.length > 0 && nextStep !== -1 && (
        <h3 style={{ marginTop: "20px" }}>
          👉 Resume from Step {nextStep + 1}
        </h3>
      )}

      {/* 🔥 PROGRESS BAR */}
      {roadmap.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <p>Progress: {Math.round(percent)}%</p>
          <div style={styles.progressBar}>
            <div
              style={{
                ...styles.progressFill,
                width: `${percent}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* 🔥 ROADMAP CARDS */}
      <div style={styles.timeline}>
        {roadmap.map((step, index) => (
          <div key={index} style={styles.card}>
            
            <div style={styles.circle}>{index + 1}</div>

            <div style={styles.content}>
              <p>{step}</p>

              <label>
                <input
                  type="checkbox"
                  checked={progress[index] || false}
                  onChange={() => toggleStep(index)}
                />{" "}
                Mark Done
              </label>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#f4f6f8",
    minHeight: "100vh",
  },

  inputBox: {
    marginTop: "20px",
  },

  input: {
    padding: "10px",
    width: "250px",
  },

  button: {
    marginLeft: "10px",
    padding: "10px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
  },

  timeline: {
    marginTop: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  card: {
    display: "flex",
    alignItems: "center",
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  circle: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#007bff",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "15px",
  },

  content: {
    flex: 1,
  },

  progressBar: {
    height: "10px",
    background: "#ddd",
    borderRadius: "5px",
  },

  progressFill: {
    height: "100%",
    background: "green",
    borderRadius: "5px",
  },

  
};

export default Roadmap;