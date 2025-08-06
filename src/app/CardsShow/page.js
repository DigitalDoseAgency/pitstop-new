import BuyAndSellCard from "@/components/ResuableCards/BuyAndSellCard/BuyAndSellCard";
import style from './testCards.module.css'
export default function Page() {
    return (
        <div className= {style.testCards}>
            <BuyAndSellCard />
        </div>
    );
}
