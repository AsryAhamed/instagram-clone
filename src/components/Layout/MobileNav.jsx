import { NavLink } from "react-router-dom";
import {
  AiOutlineHome, AiFillHome,
  AiOutlineCompass, AiFillCompass,
  AiOutlineHeart, AiFillHeart,
  AiOutlinePlusSquare,
} from "react-icons/ai";
import { BsPerson, BsPersonFill } from "react-icons/bs";

const MobileNav = ({ onUpload }) => {
  const navItems = [
    { path: "/", icon: <AiOutlineHome size={26} />, activeIcon: <AiFillHome size={26} /> },
    { path: "/explore", icon: <AiOutlineCompass size={26} />, activeIcon: <AiFillCompass size={26} /> },
    { path: "/notifications", icon: <AiOutlineHeart size={26} />, activeIcon: <AiFillHeart size={26} /> },
    { path: "/profile", icon: <BsPerson size={26} />, activeIcon: <BsPersonFill size={26} /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-ig-dark border-t border-ig-border dark:border-ig-dark-border z-50 lg:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ path, icon, activeIcon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `p-2 rounded-lg ${isActive ? "text-black dark:text-white" : "text-gray-500 dark:text-gray-400"}`
            }
          >
            {({ isActive }) => (isActive ? activeIcon : icon)}
          </NavLink>
        ))}
        <button
          onClick={onUpload}
          className="p-2 text-gray-500 dark:text-gray-400"
        >
          <AiOutlinePlusSquare size={26} />
        </button>
      </div>
    </nav>
  );
};

export default MobileNav;