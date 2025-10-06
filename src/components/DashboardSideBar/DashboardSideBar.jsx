"use client";

import React, { useEffect, useState } from "react";
import { FiLogOut } from "react-icons/fi";
import style from "./dashboardSideBar.module.css";
import { usePathname } from "next/navigation";

const DashboardSideBar = ({
  menuItems = [],
  onLogout = () => {},
  isSidebarOpen = false, // controlled prop from parent (mobile toggling)
  onClose = () => {},
}) => {
  const pathname = usePathname?.() || "";
  const segments = pathname.split("/").filter(Boolean);
  const activeItemId = (segments.pop() || "").toLowerCase();

  // Local open state: respects parent on mobile, forces open on desktop
  const [open, setOpen] = useState(() => {
    // if window is not defined (SSR) default to true so desktop looks fine after hydration
    if (typeof window === "undefined") return true;
    return window.innerWidth >= 769 ? true : !!isSidebarOpen;
  });

  useEffect(() => {
    // keep in sync when parent prop changes on mobile
    if (typeof window === "undefined") return;

    const handleResize = () => {
      if (window.innerWidth >= 769) {
        setOpen(true); // always open on desktop
      } else {
        setOpen(!!isSidebarOpen); // follow parent on mobile
      }
    };

    // initialize
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isSidebarOpen]);

  return (
    <aside
      className={`${style.sidebar} ${open ? style.open : style.closed}`}
      aria-expanded={open}
    >
      <div className={style.header}>
        <div className={style.logo}>
          <span className={style.logoIcon} aria-hidden>
            ⛽
          </span>
          <span className={style.logoText}>pitstop</span>
        </div>
      </div>

      <nav className={style.menu} aria-label="Main navigation">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`${style.menuItem} ${
              activeItemId === (item.id || "").toLowerCase() ? style.active : ""
            }`}
            onClick={() => {
              if (typeof item.onClick === "function") item.onClick();
              // If on mobile, parent might close; call onClose so parent can hide overlay/panel
              onClose();
            }}
            type="button"
          >
            <span className={style.icon}>
              {/* item.icon might be a node or a string */}
              {item.icon}
            </span>
            <span className={style.label}>{item.label}</span>
          </button>
        ))}
      </nav>

      <button
        className={style.logout}
        onClick={() => {
          onLogout();
          onClose();
        }}
        type="button"
      >
        <FiLogOut size={18} />
        <span className={style.logoutLabel}>Logout</span>
      </button>
    </aside>
  );
};

export default DashboardSideBar;
