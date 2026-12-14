import Link from "next/link";
import { products } from "../lib/products";

export default function CatalogPage() {
  return (
    <>
      <div className="intro">
        <h1>Everyday objects</h1>
        <p>A small collection for work and home.</p>
      </div>
      <ul className="catalog">
        {products.map((product) => (
          <li key={product.slug}>
            <Link className="product-card" href={"/products/" + product.slug + "/"}>
              <span className={"swatch " + product.tone} aria-hidden="true" />
              <span className="product-copy">
                <strong>{product.name}</strong>
                <span>{product.category}</span>
              </span>
              <span>{product.price}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
