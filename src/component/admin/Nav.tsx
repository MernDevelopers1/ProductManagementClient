"use client";
import { useState, useRef, useEffect } from "react";
import { FaBars, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { RiArrowDropDownFill } from "react-icons/ri";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Nav = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const isSidebarOpen = true; // This should be passed as a prop or managed via context
  const toggleSidebar = () => {
    // Implement sidebar toggle logic here
    console.log("Sidebar toggled"); // This is a placeholder
  };

  // Hide dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  const logout = () => {
    // Implement logout logic here (e.g., clear cookies, tokens, etc.)
    router.push("/login");
  };

  return (
    <div className="h-14 bg-black flex justify-between items-center px-4">
      {/* Left Toggle Button */}
      <button
        onClick={toggleSidebar}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="text-white text-lg p-2 rounded hover:bg-gray-800 transition"
      >
        {isHovered ? (
          isSidebarOpen ? (
            <FaArrowLeft />
          ) : (
            <FaArrowRight />
          )
        ) : (
          <FaBars />
        )}
      </button>
      <div className="relative" ref={dropdownRef}>
        <div
          className="flex items-center cursor-pointer hover:bg-gray-800 p-2"
          onClick={() => setShowDropdown((prev) => !prev)}
        >
          {/* Right Avatar */}
          <div className="bg-red-700 rounded-full h-10 w-10 mr-1 overflow-hidden">
            <Image
              src="/assets/images/male avatar.png"
              alt="User Avatar"
              width={40}
              height={40}
              className="rounded-full"
            />
          </div>
          <RiArrowDropDownFill className="text-white text-2xl" />
        </div>
        {showDropdown && (
          <div className="text-white ml-2 absolute right-0 top-12 shadow-lg bg-white w-28 z-10">
            <ul className="text-black">
              <li className="px-4 py-2 hover:bg-gray-200 cursor-pointer">
                Profile
              </li>
              <li className="px-4 py-2 hover:bg-gray-200 cursor-pointer">
                Settings
              </li>
              <li
                className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                onClick={logout}
              >
                Logout
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Nav;
