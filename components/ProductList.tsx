"use client";

import { useCartStore } from "@/store/cartStore";

interface Product {
  id: number;
  name: string;
  price: number;
}

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="grid grid-cols-3 gap-6 mt-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white p-6 rounded-xl shadow text-center"
        >
          <h2 className="text-lg font-semibold text-blue-500">
            {product.name}
          </h2>

          <p className="text-gray-600 mt-2">
            ₹{product.price}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="mt-4 bg-black text-white px-4 py-2 rounded"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}