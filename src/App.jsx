import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="flex" style={{ minHeight: "100vh" }}>
      <Sidebar active={activePage} onNavigate={setActivePage} />
      <main className="flex-1 overflow-auto">
        {activePage === "dashboard" && <Dashboard />}
        {activePage !== "dashboard" && (
          <div className="flex align-items-center justify-content-center" style={{ height: "100vh" }}>
            <div className="text-center">
              <i className="pi pi-wrench text-5xl text-400 mb-3" />
              <h2 className="text-600 font-semibold">
                {activePage.charAt(0).toUpperCase() + activePage.slice(1)} — Coming Soon
              </h2>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
