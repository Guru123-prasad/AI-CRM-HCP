import { useEffect, useState } from "react";
import api from "../api";

function History() {
  const [history, setHistory] = useState([]);

  // Load all interactions
  const loadHistory = async () => {
    try {
      const response = await api.get("/history");
      setHistory(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load history");
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // Delete interaction
  const deleteInteraction = async (id) => {
    if (!window.confirm("Are you sure you want to delete this interaction?")) {
      return;
    }

    try {
      await api.delete(`/delete/${id}`);
      alert("Interaction Deleted Successfully");

      // Reload history
      loadHistory();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  return (
    <div className="content">
      <h1>Interaction History</h1>

      {history.length === 0 ? (
        <h3>No Interactions Found</h3>
      ) : (
        history.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "10px",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            <h2>{item.doctor}</h2>

            <p>
              <b>Hospital:</b> {item.hospital}
            </p>

            <p>
              <b>Meeting Date:</b> {item.date}
            </p>

            <p>
              <b>Product:</b> {item.product}
            </p>

            <p>
              <b>Discussion:</b> {item.discussion}
            </p>

            <button
              onClick={() => deleteInteraction(item.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default History;
