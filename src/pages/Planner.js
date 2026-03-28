import React, { useState, useEffect } from "react";

export default function Planner({ onBack }) {
  const totalDays = 30;

  const [progressMap, setProgressMap] = useState(() => {
    const saved = localStorage.getItem("progressMap");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("progressMap", JSON.stringify(progressMap));
  }, [progressMap]);

  const completed = Object.values(progressMap).filter(
    (v) => v === "done"
  ).length;

  const progressPercent = Math.round((completed / totalDays) * 100);

  const updateStatus = (key, status) => {
    setProgressMap({ ...progressMap, [key]: status });
  };

  // 🔥 FULL EXPANDED ROADMAP
  const roadmap = [
    {
      day: 1,
      title: "Python Basics",
      videos: [
        { title: "Python Full Course", link: "https://www.youtube.com/watch?v=_uQrJ0TkZlc", thumb: "https://img.youtube.com/vi/_uQrJ0TkZlc/0.jpg" },
        { title: "Python in 4 Hours", link: "https://www.youtube.com/watch?v=rfscVS0vtbw", thumb: "https://img.youtube.com/vi/rfscVS0vtbw/0.jpg" },
        { title: "Python Setup", link: "https://www.youtube.com/watch?v=YYXdXT2l-Gg", thumb: "https://img.youtube.com/vi/YYXdXT2l-Gg/0.jpg" }
      ]
    },

    {
      day: 2,
      title: "AI Basics",
      videos: [
        { title: "What is AI?", link: "https://www.youtube.com/watch?v=2ePf9rue1Ao", thumb: "https://img.youtube.com/vi/2ePf9rue1Ao/0.jpg" },
        { title: "AI Roadmap", link: "https://www.youtube.com/watch?v=aircAruvnKk", thumb: "https://img.youtube.com/vi/aircAruvnKk/0.jpg" },
        { title: "AI Explained Simply", link: "https://www.youtube.com/watch?v=JMUxmLyrhSk", thumb: "https://img.youtube.com/vi/JMUxmLyrhSk/0.jpg" }
      ]
    },

    {
      day: 3,
      title: "Machine Learning",
      videos: [
        { title: "ML Full Course", link: "https://www.youtube.com/watch?v=GwIo3gDZCVQ", thumb: "https://img.youtube.com/vi/GwIo3gDZCVQ/0.jpg" },
        { title: "ML Crash Course", link: "https://www.youtube.com/watch?v=ukzFI9rgwfU", thumb: "https://img.youtube.com/vi/ukzFI9rgwfU/0.jpg" },
        { title: "ML Basics", link: "https://www.youtube.com/watch?v=Gv9_4yMHFhI", thumb: "https://img.youtube.com/vi/Gv9_4yMHFhI/0.jpg" }
      ]
    },

    {
      day: 4,
      title: "ML Algorithms",
      videos: [
        { title: "Algorithms Explained", link: "https://www.youtube.com/watch?v=7eh4d6sabA0", thumb: "https://img.youtube.com/vi/7eh4d6sabA0/0.jpg" },
        { title: "Linear Regression", link: "https://www.youtube.com/watch?v=nk2CQITm_eo", thumb: "https://img.youtube.com/vi/nk2CQITm_eo/0.jpg" },
        { title: "Decision Trees", link: "https://www.youtube.com/watch?v=7VeUPuFGJHk", thumb: "https://img.youtube.com/vi/7VeUPuFGJHk/0.jpg" }
      ]
    },

    {
      day: 5,
      title: "Deep Learning",
      videos: [
        { title: "Neural Networks", link: "https://www.youtube.com/watch?v=aircAruvnKk", thumb: "https://img.youtube.com/vi/aircAruvnKk/0.jpg" },
        { title: "Deep Learning Intro", link: "https://www.youtube.com/watch?v=O5xeyoRL95U", thumb: "https://img.youtube.com/vi/O5xeyoRL95U/0.jpg" },
        { title: "TensorFlow Basics", link: "https://www.youtube.com/watch?v=tPYj3fFJGjk", thumb: "https://img.youtube.com/vi/tPYj3fFJGjk/0.jpg" }
      ]
    },

    {
      day: 6,
      title: "Projects",
      videos: [
        { title: "AI Project Ideas", link: "https://www.youtube.com/watch?v=8ext9G7xspg", thumb: "https://img.youtube.com/vi/8ext9G7xspg/0.jpg" },
        { title: "Build ML Project", link: "https://www.youtube.com/watch?v=R9OHn5ZF4Uo", thumb: "https://img.youtube.com/vi/R9OHn5ZF4Uo/0.jpg" },
        { title: "Portfolio Guide", link: "https://www.youtube.com/watch?v=nu_pCVPKzTk", thumb: "https://img.youtube.com/vi/nu_pCVPKzTk/0.jpg" }
      ]
    },

    {
      day: 7,
      title: "Advanced AI",
      videos: [
        { title: "NLP Basics", link: "https://www.youtube.com/watch?v=fNxaJsNG3-s", thumb: "https://img.youtube.com/vi/fNxaJsNG3-s/0.jpg" },
        { title: "Computer Vision", link: "https://www.youtube.com/watch?v=oXlwWbU8l2o", thumb: "https://img.youtube.com/vi/oXlwWbU8l2o/0.jpg" },
        { title: "Future of AI", link: "https://www.youtube.com/watch?v=5NgNicANyqM", thumb: "https://img.youtube.com/vi/5NgNicANyqM/0.jpg" }
      ]
    }
  ];

  return (
    <div style={{ padding: "30px", background: "#f5f7fa", minHeight: "100vh" }}>

      

      {/* HEADER */}
      <div style={{
        background: "#2d6cdf",
        color: "white",
        padding: "15px",
        borderRadius: "10px",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: "20px"
      }}>
        📅 Smart Learning Planner
      </div>

      {/* PROGRESS */}
      <div style={{ marginTop: "25px" }}>
        <h3>Your Progress</h3>

        <div style={{ background: "#ddd", height: "10px" }}>
          <div style={{
            width: `${progressPercent}%`,
            background: "green",
            height: "100%"
          }} />
        </div>

        <p>{progressPercent}% Completed</p>
      </div>

      {/* CALENDAR */}
      <div style={{ marginTop: "25px" }}>
        <h3>Learning Calendar</h3>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "8px"
        }}>
          {Array.from({ length: totalDays }, (_, i) => {
            const day = i + 1;

            const done = Object.keys(progressMap).some(
              (k) => k.startsWith(day + "-") && progressMap[k] === "done"
            );

            return (
              <div key={day} style={{
                background: done ? "green" : "#ccc",
                color: "white",
                padding: "12px",
                textAlign: "center",
                borderRadius: "6px"
              }}>
                {day}
              </div>
            );
          })}
        </div>
      </div>

      {/* ROADMAP */}
      {roadmap.map((d) => (
        <div key={d.day} style={{ marginTop: "30px" }}>
          <h3>Day {d.day}: {d.title}</h3>

          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {d.videos.map((v, i) => {
              const key = `${d.day}-${i}`;
              const status = progressMap[key];

              return (
                <div key={i} style={{
                  background: "white",
                  padding: "10px",
                  borderRadius: "10px",
                  width: "250px"
                }}>
                  <a href={v.link} target="_blank" rel="noreferrer">
                    <img src={v.thumb} style={{ width: "100%" }} />
                  </a>

                  <p><b>{v.title}</b></p>

                  <p>
                    {status === "done"
                      ? "✅ Completed"
                      : status === "skip"
                      ? "❌ Skipped"
                      : "⏳ Pending"}
                  </p>

                  <button onClick={() => updateStatus(key, "done")}>
                    Done
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}

    </div>
  );
}