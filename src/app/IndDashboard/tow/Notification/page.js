import DashboardNotification from "@/components/DashboardNotification/DashboardNotification";

export default function Page() {
  const tabs = [
    { id: 1, label: "All", api: "/api/notifications/garage/all" },
    { id: 2, label: "Buy", api: "/api/notifications/garage/buy" },
    { id: 3, label: "Sell", api: "/api/notifications/garage/sell" },
    { id: 4, label: "Spare Parts", api: "/api/notifications/garage/spare" },
    { id: 5, label: "Rentals", api: "/api/notifications/garage/rentals" },
  ];

  return (
    <div style={{ padding: 24 }}>
      <DashboardNotification tabs={tabs} />
    </div>
  );
}
