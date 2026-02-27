export interface Product {
  id: number;
  name: string;
  price: number;
}

export const products: Product[] = [
  { id: 1, name: "Laptop", price: 80000 },
  { id: 2, name: "Phone", price: 50000 },
  { id: 3, name: "Headphones", price: 2000 },
];