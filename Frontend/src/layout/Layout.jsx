import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import UserManagement from "../pages/UserManagement.jsx";

const Layout = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("dashboard");

  const handleSectionChange = (section) => {
    setActiveSection(section);

    navigate(`/app/${section}`);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar
        setActiveSection={handleSectionChange}
        activeSection={activeSection}
      />
      <div className="flex-1">
        <Topbar />
        <div className="p-4">
          {activeSection === "dashboard" && <Dashboard />}
          {activeSection === "user-management" && <UserManagement />}
        </div>
      </div>
    </div>
  );
};

export default Layout;
