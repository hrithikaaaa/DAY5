"use client";

import ProductList from "@/components/ProductList";
import { products } from "@/features/data";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";

export default function Home() {
  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl text-red-400 font-bold">
        Zustand Cart Project
      </h1>

      <p className="mt-4">
        Cart items: {cart.length}
      </p>

      <ProductList
        products={products}
        onAdd={addToCart}
      />

      <Link
        href="/cart"
        className="mt-6 inline-block bg-green-600 text-white px-4 py-2 rounded"
      >
        Go To Cart Page
      </Link>
    </main>
  );
}