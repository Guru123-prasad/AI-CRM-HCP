import { useState } from "react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import LogInteraction from "./pages/LogInteraction";
import History from "./pages/History";
import Chat from "./pages/Chat";
import Followups from "./pages/Followups";

import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="app">

      <Sidebar setPage={setPage} />

      <div className="content">

        {page === "dashboard" && <Dashboard />}

        {page === "log" && <LogInteraction />}

        {page === "history" && <History />}

        {page === "chat" && <Chat />}

        {page === "followup" && <Followups />}

      </div>

    </div>
  );
}

export default App;
