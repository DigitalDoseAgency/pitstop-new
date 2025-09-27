import ProductDetails from "./productDetails";

export default function ProductDetailPage({ params }) {
  const { id } = params; // dynamic route id
  return <ProductDetails productId={id} />;
}
