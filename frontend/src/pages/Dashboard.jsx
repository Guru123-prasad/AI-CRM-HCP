import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function Dashboard() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/history")
      .then((res) => setHistory(res.data))
      .catch((err) => console.log(err));
  }, []);

  const totalDoctors = new Set(
    history.filter((h) => h.doctor).map((h) => h.doctor)
  ).size;

  const totalInteractions = history.length;

  const followups = history.length;

  const aiSummaries = history.length;

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2966/2966483.png"
          alt="Hospital"
        />

        <h1>AI CRM Dashboard</h1>
      </div>

      <div className="dashboard-cards">

        <div className="card">
          <h2>👨‍⚕️ Total Doctors</h2>
          <h1>{totalDoctors}</h1>
        </div>

        <div className="card">
          <h2>📝 Total Interactions</h2>
          <h1>{totalInteractions}</h1>
        </div>

        <div className="card">
          <h2>📅 Follow-ups</h2>
          <h1>{followups}</h1>
        </div>

        <div className="card">
          <h2>🤖 AI Summaries</h2>
          <h1>{aiSummaries}</h1>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;