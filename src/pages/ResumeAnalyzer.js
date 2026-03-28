import React, { useState } from "react";

export default function ResumeAnalyzer({ goBack }) {

  const [text, setText] = useState("");
  const [role, setRole] = useState("frontend");
  const [result, setResult] = useState(null);

  const skills = [
    "html","css","javascript","react","node","python","sql","git","c++"
  ];

  const roles = {
    frontend: ["html","css","javascript","react"],
    backend: ["node","python","sql"],
    fullstack: ["html","css","javascript","react","node","sql"]
  };

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const txt = await file.text();
    setText(txt.toLowerCase());
  };

  const analyze = () => {
    const userSkills = skills.filter(skill => text.includes(skill));
    const required = roles[role];

    const missing = required.filter(skill => !userSkills.includes(skill));

    let score = Math.round((userSkills.length / required.length) * 100);
    if (score > 100) score = 100;

    setResult({ userSkills, missing, score });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f7fb",
      padding: "30px",
      position: "relative"
    }}>

      

      {/* CENTER CONTENT */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "60px"
      }}>

        {/* HEADER */}
        <h1>Resume Analyzer</h1>
        <p style={{ color: "#666" }}>
          Upload → Analyze → Improve
        </p>

        {/* UPLOAD BOX */}
        <div style={{
          marginTop: "25px",
          padding: "30px",
          border: "2px dashed #28a745",
          borderRadius: "12px",
          width: "420px",
          background: "#fff",
          textAlign: "center"
        }}>
          <input type="file" onChange={handleFile} />
          <br /><br />

          <button style={{
            background: "#28a745",
            color: "white",
            padding: "10px 20px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer"
          }}>
            Upload Resume
          </button>
        </div>

        {/* ROLE */}
        <div style={{ marginTop: "20px" }}>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              padding: "8px 12px",
              borderRadius: "6px"
            }}
          >
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="fullstack">Fullstack</option>
          </select>
        </div>

        {/* ANALYZE BUTTON */}
        <button
          onClick={analyze}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Analyze Resume
        </button>

        {/* RESULT */}
        {result && (
          <div style={{
            marginTop: "40px",
            background: "white",
            padding: "25px",
            width: "600px",
            borderRadius: "12px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
          }}>
            <h3>Score: {result.score}%</h3>

            {/* PROGRESS BAR */}
            <div style={{
              height: "12px",
              background: "#eee",
              borderRadius: "10px",
              overflow: "hidden"
            }}>
              <div style={{
                width: `${result.score}%`,
                height: "100%",
                background: "#28a745",
                transition: "0.4s"
              }} />
            </div>

            <h4 style={{ marginTop: "20px" }}>Detected Skills</h4>
            <p>
              {result.userSkills.length
                ? result.userSkills.join(", ")
                : "None"}
            </p>

            <h4>Missing Skills</h4>
            <p style={{ color: "red" }}>
              {result.missing.length
                ? result.missing.join(", ")
                : "None 🎉"}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}