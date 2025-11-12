import React, { useState, useEffect } from "react";
import { FiLogOut, FiMenu, FiX } from "react-icons/fi";
import style from "./dashboardSideBar.module.css";

const DashboardSideBar = ({
  menuItems = [
    { id: "overview", label: "Overview", icon: "📊", onClick: () => {} },
    { id: "myListings", label: "My Listings", icon: "📋", onClick: () => {} },
     { id: "myGarages", label: "My Garages", icon: "📋", onClick: () => {} },
    { id: "report", label: "Report", icon: "📑", onClick: () => {} },
  ],
  onLogout = () => {},
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [activeItem, setActiveItem] = useState("overview");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setIsMobile(true);
        setIsOpen(false); // default closed on mobile
      } else {
        setIsMobile(false);
        setIsOpen(true); // always open on desktop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && isMobile && (
        <div className={style.overlay} onClick={() => setIsOpen(false)} />
      )}

      <aside
        className={`${style.sidebar} ${isOpen ? style.open : style.closed}`}
      >
        {/* Header (logo or hamburger / close) */}
        <div className={style.header}>
          {!isOpen && isMobile && (
            <button className={style.iconBtn} onClick={() => setIsOpen(true)}>
              <FiMenu size={20} />
            </button>
          )}

          {isOpen && (
            <>
              <div className={style.logo}>
                <span className={style.logoIcon}>⛽</span>
                <span className={style.logoText}>pitstop</span>
              </div>
              {isMobile && (
                <button className={style.iconBtn} onClick={() => setIsOpen(false)}>
                  <FiX size={20} />
                </button>
              )}
            </>
          )}
        </div>

        {/* Menu */}
        <nav className={style.menu}>
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`${style.menuItem} ${
                activeItem === item.id ? style.active : ""
              }`}
              onClick={() => {
                setActiveItem(item.id);
                item.onClick();
              }}
            >
              <span className={style.icon}>
                {typeof item.icon === "string" ? item.icon : item.icon}
              </span>
              {isOpen && <span className={style.label}>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <button className={style.logout} onClick={onLogout}>
          <FiLogOut size={18} />
          {isOpen && <span>Logout</span>}
        </button>
      </aside>
    </>
  );
};

export default DashboardSideBar;
