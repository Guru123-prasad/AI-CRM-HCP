import { useState } from "react";
import api from "../api";

function Chat() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");

  const generateSummary = async () => {
    try {
      const response = await api.post("/summary", {
        text: text,
      });

      setSummary(response.data.summary);

    } catch (error) {
      console.log(error);
      alert("AI Chat is not working");
    }
  };

  return (
    <div className="form">
      <h1>💬 AI Chat</h1>

      <textarea
        rows="8"
        placeholder="Type your conversation here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <br />
      <br />

      <button className="saveBtn" onClick={generateSummary}>
        Generate Summary
      </button>

      <br />
      <br />

      <h3>Summary</h3>

      <textarea
        rows="6"
        value={summary}
        readOnly
      ></textarea>
    </div>
  );
}

export default Chat;
