
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import SectionPage from "./pages/SectionPage";
import "./App.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <BrowserRouter>
      <div className={`app-layout ${darkMode ? "dark-mode" : ""}`}>
        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  darkMode={darkMode}
                  setDarkMode={setDarkMode}
                />
              }
            />

            <Route
              path="/customers"
              element={<SectionPage type="customers" />}
            />

            <Route
              path="/orders"
              element={<SectionPage type="orders" />}
            />

            <Route
              path="/analytics"
              element={<SectionPage type="analytics" />}
            />

            <Route
              path="/tasks"
              element={<SectionPage type="tasks" />}
            />

            <Route
              path="/settings"
              element={<SectionPage type="settings" />}
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
