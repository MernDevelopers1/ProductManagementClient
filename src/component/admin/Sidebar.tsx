import { FaUser, FaCog, FaUserGraduate, FaCertificate } from "react-icons/fa";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import { RiComputerFill } from "react-icons/ri";
import { MdDashboard } from "react-icons/md";
import Link from "next/link";

const menuItems = [
  { icon: <MdDashboard />, text: "Dashboard", Link: "/admin" },
  { icon: <FaUser />, text: "Products", Link: "/admin/products" },
];

const Sidebar = () => {
  const isSidebarOpen = true; // This should be passed as a prop or managed via context
  return (
    <div
      className={`h-screen bg-black text-white flex flex-col transition-all duration-300`}
      style={{
        width: isSidebarOpen ? "240px" : "80px",
      }}
    >
      <div className="flex items-center justify-center h-14">
        <h1 className={`text-lg ${isSidebarOpen ? "block" : "hidden"}`}>
          Dashboard
        </h1>
      </div>
      <div className="flex-1 mt-8 space-y-4">
        {menuItems.map((item, index) => (
          <Link href={item.Link} key={index}>
            <div
              className={`flex items-center ${
                !isSidebarOpen ? "justify-center" : ""
              } gap-4 px-4 py-2 hover:bg-gray-800 transition cursor-pointer`}
            >
              <span className="text-lg">{item.icon}</span>
              {isSidebarOpen && (
                <span className="whitespace-nowrap">{item.text}</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
