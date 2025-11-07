import Overview from "./Overview.jsx";
import CreditSpent from "./CreditSpent.jsx";
import MetricCard from "./MetricCard.jsx";
import WalletSection from "./WalletSection.jsx";
export default function Page() {
  return (
    <>
      <div>
        <Overview />
        <CreditSpent />
        <MetricCard/>
        <WalletSection/>
      </div>
    </>
  );
}
