"use client";

import { useEffect, useState } from "react";
import DashboardSideBar from "@/components/DashboardSideBar/DashboardSideBar";
import {
  MdDashboard,
  MdOutlineViewList,
  MdAssessment,
  MdAccountBalanceWallet,
  MdCreditCard,
  MdDescription,
  MdSettings,
  MdHelpOutline,
} from "react-icons/md";
import { useRouter, usePathname } from "next/navigation";
import style from "./garageDashboard.module.css";
import AdminNavbar from "@/components/AdminNavbar/AdminNavbar";

export default function DealershipDashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/Dashboard/garageDashboard") {
      router.replace("/Dashboard/garageDashboard/Overview");
    }
  }, [pathname, router]);

  const menuItems = [
    {
      id: "overview",
      label: "Overview",
      icon: <MdDashboard />,
      onClick: () => router.push("/Dashboard/garageDashboard/Overview"),
    },
    {
      id: "myListings",
      label: "My Listings",
      icon: <MdOutlineViewList />,
      onClick: () => router.push("/Dashboard/garageDashboard/MyListings"),
    },
    {
      id: "report",
      label: "Report",
      icon: <MdAssessment />,
      onClick: () => router.push("/Dashboard/garageDashboard/Report"),
    },
    {
      id: "wallet",
      label: "Wallet",
      icon: <MdAccountBalanceWallet />,
      onClick: () => router.push("/Dashboard/garageDashboard/Wallet"),
    },
    {
      id: "credits",
      label: "Credits",
      icon: <MdCreditCard />,
      onClick: () => router.push("/Dashboard/garageDashboard/Credits"),
    },
    {
      id: "documents",
      label: "Documents",
      icon: <MdDescription />,
      onClick: () => router.push("/Dashboard/garageDashboard/Documents"),
    },
    {
      id: "settings",
      label: "Settings",
      icon: <MdSettings />,
      onClick: () => router.push("/Dashboard/garageDashboard/Settings"),
    },
    {
      id: "help",
      label: "Help",
      icon: <MdHelpOutline />,
      onClick: () => router.push("/Dashboard/garageDashboard/Help"),
    },
  ];

  return (
    <main className={style.container}>
      <aside
        className={`${style.DashboardSideBar} ${
          isSidebarOpen ? style.sidebarOpen : ""
        }`}
      >
        <DashboardSideBar
          menuItems={menuItems}
          onLogout={() => alert("Logout clicked")}
          isSidebarOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      </aside>

      <div className={style.content}>
        <nav className={style.dashboardNav}>
          <AdminNavbar
            notificationPath="/Dashboard/garageDashboard/Notification"
            onMenuClick={() => setIsSidebarOpen((prev) => !prev)}
          />
        </nav>

        <div className={style.pageContent}>{children}</div>
      </div>
      {isSidebarOpen && (
        <div
          className={style.mobileOverlay}
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </main>
  );
}