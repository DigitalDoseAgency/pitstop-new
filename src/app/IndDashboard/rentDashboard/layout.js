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
import AdminNavbar from "@/components/AdminNavbar/AdminNavbar";

import style from "./rentDashboard.module.css";

export default function DealershipDashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/Dashboard/rentDashboard") {
      router.replace("/Dashboard/rentDashboard/Overview");
    }
  }, [pathname, router]);

  const menuItems = [
    {
      id: "overview",
      label: "Overview",
      icon: <MdDashboard />,
      onClick: () => router.push("/Dashboard/rentDashboard/Overview"),
    },
    {
      id: "myListings",
      label: "My Listings",
      icon: <MdOutlineViewList />,
      onClick: () => router.push("/Dashboard/rentDashboard/MyListings"),
    },
    {
      id: "report",
      label: "Report",
      icon: <MdAssessment />,
      onClick: () => router.push("/Dashboard/rentDashboard/Report"),
    },
    {
      id: "wallet",
      label: "Wallet",
      icon: <MdAccountBalanceWallet />,
      onClick: () => router.push("/Dashboard/rentDashboard/Wallet"),
    },
    {
      id: "credits",
      label: "Credits",
      icon: <MdCreditCard />,
      onClick: () => router.push("/Dashboard/rentDashboard/Credits"),
    },
    {
      id: "documents",
      label: "Documents",
      icon: <MdDescription />,
      onClick: () => router.push("/Dashboard/rentDashboard/Documents"),
    },
    {
      id: "settings",
      label: "Settings",
      icon: <MdSettings />,
      onClick: () => router.push("/Dashboard/rentDashboard/Settings"),
    },
    {
      id: "help",
      label: "Help",
      icon: <MdHelpOutline />,
      onClick: () => router.push("/Dashboard/rentDashboard/Help"),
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
            notificationPath="/Dashboard/rentDashboard/Notification"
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
