// Services/GarageDetails [id]/page.js
import GarageDetails from "./GarageDetails";

export default function GarageDetailsPage({ params }) {
  const { id } = params; // ✅ Next.js injects this from the URL

  return <GarageDetails id={id} />;
}
