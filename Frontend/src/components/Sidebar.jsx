import React from "react";
import { Home, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Sidebar({ setActiveSection }) {
  const navigate = useNavigate();

  const handleClick = (section) => {
    setActiveSection(section);
    navigate(`/layout/${section}`);
  };

  return (
    <aside className="w-64 bg-white shadow-md flex flex-col ml-4">
      <div className="p-6 flex justify-center items-center border-b">
        <img src={logo} alt="Logo" className="w-32 h-auto object-contain" />
      </div>

      <nav className="flex-1 mt-6">
        <ul>
          <li
            className="flex items-center px-6 py-3 cursor-pointer hover:bg-yellow-100 hover:text-yellow-500 text-gray-600 font-medium rounded-r-full"
            onClick={() => handleClick("dashboard")}
          >
            <Home className="w-5 h-5 mr-3" />
            Dashboard
          </li>
          <li
            className="flex items-center px-6 py-3 cursor-pointer text-gray-600 hover:bg-yellow-100 hover:text-yellow-500 font-medium rounded-r-full"
            onClick={() => handleClick("user-management")}
          >
            <Users className="w-5 h-5 mr-3" />
            User Management
          </li>
        </ul>
      </nav>

      <div className="p-4 text-xs text-gray-400 border-t">Version 1.00.00</div>
    </aside>
  );
}
