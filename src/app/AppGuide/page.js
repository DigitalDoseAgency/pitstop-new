import GuideHero from "./PageSections/GuideHero/GuideHero";
import GuideMain from "./PageSections/GuideMain/GuideMain";
import GuideOther from "./PageSections/GuideOther/GuideOther";
import GuideEnd from "./PageSections/GuideEnd/GuideEnd";

export default function Page() {
    return (
        <>
            <GuideHero />
            <GuideMain />
            <GuideOther />
            <GuideEnd />
        </>
    );
}
