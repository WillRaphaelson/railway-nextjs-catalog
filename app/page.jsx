import Image from "next/image";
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
              <Image
                className="product-photo"
                src={product.image}
                alt=""
                width={1280}
                height={960}
                unoptimized
              />
              <span className="product-caption">
                <span>
                  <strong>{product.name}</strong>
                  <span className="category">{product.category}</span>
                </span>
                <span className="price">{product.price}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
