function Sidebar({ setPage }) {
  return (
    <div className="sidebar">
      <h2>🏥 AI CRM</h2>

      <button onClick={() => setPage("dashboard")}>
        🏠 Dashboard
      </button>

      <button onClick={() => setPage("log")}>
        ➕ Log Interaction
      </button>

      <button onClick={() => setPage("history")}>
        📋 History
      </button>

      <button onClick={() => setPage("chat")}>
        💬 AI Chat
      </button>

      <button onClick={() => setPage("followup")}>
        📅 Follow-ups
      </button>
    </div>
  );
}

export default Sidebar;
