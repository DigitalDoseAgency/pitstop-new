"use client";
import DashboardSideBar from "@/components/DashboardSideBar/DashboardSideBar";
import {
    MdDashboard, MdOutlineViewList, MdAssessment,
    MdAccountBalanceWallet,
    MdCreditCard,
    MdDescription,
    MdSettings,
    MdHelpOutline,
} from "react-icons/md";
import { useRouter } from "next/navigation"; // use next/navigation in App Router
import style from "./dealershipDashboard.module.css";

export default function DealershipDashboardLayout({ children }) {
    const router = useRouter();

    const menuItems = [
        {
            id: "overview",
            label: "Overview",
            icon: <MdDashboard />,
            onClick: () =>
                router.push("/Dashboard/dealershipDashboard/Overview"),
        },
        {
            id: "myListings",
            label: "My Listings",
            icon: <MdOutlineViewList />,
            onClick: () =>
                router.push("/Dashboard/dealershipDashboard/MyListings"),
        },
        {
            id: "report",
            label: "Report",
            icon: <MdAssessment />,
            onClick: () =>
                router.push("/Dashboard/dealershipDashboard/Report"),
        },
        {
            id: "wallet",
            label: "Wallet",
            icon: <MdAccountBalanceWallet />,
            onClick: () =>
                router.push("/Dashboard/dealershipDashboard/Wallet"),
        },
        {
            id: "credits",
            label: "Credits",
            icon: <MdCreditCard />,
            onClick: () =>
                router.push("/Dashboard/dealershipDashboard/Credits"),
        },
        {
            id: "documents",
            label: "Documents",
            icon: <MdDescription />,
            onClick: () =>
                router.push("/Dashboard/dealershipDashboard/Documents"),
        },
        {
            id: "settings",
            label: "Settings",
            icon: <MdSettings />,
            onClick: () =>
                router.push("/Dashboard/dealershipDashboard/Settings"),
        },
        {
            id: "help",
            label: "Help",
            icon: <MdHelpOutline />,
            onClick: () =>
                router.push("/Dashboard/dealershipDashboard/Help"),
        },
    ];

    return (
        <main className={style.container}>

            <aside className={style.DashboardSideBar}>
                <DashboardSideBar
                    menuItems={menuItems}
                    onLogout={() => alert("Logout clicked")}
                />
            </aside>

            {/* Page Content */}
            <div className={style.content}>{children}</div>
        </main>
    );
}
