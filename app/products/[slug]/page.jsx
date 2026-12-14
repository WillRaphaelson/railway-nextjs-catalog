import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findProduct, products } from "../../../lib/products";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  return (
    <article className="detail">
      <Link className="back-link" href="/">← Back to catalog</Link>
      <div className="detail-grid">
        <Image
          className="product-photo"
          src={product.image}
          alt={product.imageAlt}
          width={1280}
          height={960}
          unoptimized
        />
        <div className="detail-copy">
          <p className="category">{product.category}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p className="price">{product.price}</p>
        </div>
      </div>
    </article>
  );
}
