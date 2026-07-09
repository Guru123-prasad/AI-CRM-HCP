import { useState } from "react";
import api from "../api";

function Followups() {

  const [text, setText] = useState("");
  const [followup, setFollowup] = useState("");

  const generateFollowup = async () => {

    try {

      const response = await api.post("/ai-followup", {
        text: text
      });

      setFollowup(response.data.followup);

    } catch (error) {

      console.log(error);

      alert("AI Follow-up is not working");

    }

  };

  return (
    <div className="form">

      <h1>📅 AI Follow-up Recommendation</h1>

      <textarea
        rows="8"
        placeholder="Enter meeting notes..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br />
      <br />

      <button
        className="saveBtn"
        onClick={generateFollowup}
      >
        Generate AI Follow-up
      </button>

      <br />
      <br />

      <h3>AI Recommendation</h3>

      <textarea
        rows="8"
        value={followup}
        readOnly
      />

    </div>
  );
}

export default Followups;