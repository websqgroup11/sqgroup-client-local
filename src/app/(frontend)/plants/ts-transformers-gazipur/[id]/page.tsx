import { tsProducts } from '@/lib/tsProducts';
import ProductDetailsClient from './ProductDetailsClient';

export function generateStaticParams() {
  return tsProducts.map((product) => ({ id: product.id.toString() }));
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = tsProducts.find((item) => item.id.toString() === id);

  if (!product) {
    return <div className="text-center py-20">Product not found</div>;
  }

  return <ProductDetailsClient initialProduct={product} />;
}