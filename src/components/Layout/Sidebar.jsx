import { NavLink, useNavigate } from "react-router-dom";
import {
  AiOutlineHome, AiFillHome,
  AiOutlineCompass, AiFillCompass,
  AiOutlineHeart, AiFillHeart,
  AiOutlineMessage, AiFillMessage,
  AiOutlinePlusSquare,
} from "react-icons/ai";
import { BsPerson, BsPersonFill } from "react-icons/bs";
import { FiSearch } from "react-icons/fi";
import { RiInstagramLine } from "react-icons/ri";
import ThemeToggle from "../UI/ThemeToggle";
import Avatar from "../UI/Avatar";
import { useApp } from "../../context/AppContext";
// eslint-disable-next-line no-unused-vars
import { useState } from "react";

const navItems = [
  { path: "/", label: "Home", icon: <AiOutlineHome size={26} />, activeIcon: <AiFillHome size={26} /> },
  { path: "/explore", label: "Explore", icon: <AiOutlineCompass size={26} />, activeIcon: <AiFillCompass size={26} /> },
  { path: "/messages", label: "Messages", icon: <AiOutlineMessage size={26} />, activeIcon: <AiFillMessage size={26} /> },
  { path: "/notifications", label: "Notifications", icon: <AiOutlineHeart size={26} />, activeIcon: <AiFillHeart size={26} /> },
  { path: "/profile", label: "Profile", icon: <BsPerson size={26} />, activeIcon: <BsPersonFill size={26} /> },
];

const Sidebar = ({ onUpload }) => {
  const { user } = useApp();
  const navigate = useNavigate();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r border-ig-border dark:border-ig-dark-border bg-white dark:bg-ig-dark z-50 flex flex-col py-6 px-4">
      {/* Logo */}
      <div className="px-3 mb-8 cursor-pointer" onClick={() => navigate("/")}>
        <div className="flex items-center gap-2">
          <RiInstagramLine size={32} className="text-ig-red" />
          <span className="text-2xl font-bold tracking-tight font-serif italic">Instagram</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        {navItems.map(({ path, label, icon, activeIcon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-4 px-3 py-3 rounded-xl transition-all font-medium text-sm
              ${isActive
                ? "bg-gray-100 dark:bg-gray-800 font-bold"
                : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>{isActive ? activeIcon : icon}</span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}

        {/* Upload Button */}
        <button
          onClick={onUpload}
          className="w-full flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all text-gray-700 dark:text-gray-300 font-medium text-sm"
        >
          <AiOutlinePlusSquare size={26} />
          <span>Create</span>
        </button>
      </nav>

      {/* Bottom */}
      <div className="space-y-1">
        <ThemeToggle />
        <NavLink
          to="/profile"
          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
        >
          <Avatar src={user.avatar} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{user.username}</p>
            <p className="text-xs text-ig-gray truncate">{user.name}</p>
          </div>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;