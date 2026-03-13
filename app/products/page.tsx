"use client";

import { useEffect, useState } from "react";
import ProductCard from "./productcard";

interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

const ProductPage = () => {
  const [products, setProducts] = useState<ProductItem[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch(
        "https://fakestoreapi.com/products?limit=10"
      );
      const data = await res.json();
      setProducts(data);
    };

    fetchProducts();
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 p-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductPage;