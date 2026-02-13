import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaProjectDiagram, FaSignOutAlt, FaUser } from "react-icons/fa";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Active link style
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition ${isActive
      ? "text-blue-600 font-semibold"
      : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Left Section */}
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center space-x-2">
              <FaProjectDiagram className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-xl text-gray-900">
                PM App
              </span>
            </NavLink>

            <div className="hidden md:flex ml-10 space-x-4">

              {/* Dashboard */}
              <NavLink to="/" className={linkClass} end>
                Dashboard
              </NavLink>

              {/* Projects */}
              <NavLink to="/projects" className={linkClass}>
                Projects
              </NavLink>

            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FaUser className="h-4 w-4 text-gray-600" />
              <span className="text-sm text-gray-700">
                {user?.name}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition"
            >
              <FaSignOutAlt className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
