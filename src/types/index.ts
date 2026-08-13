export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in ETH
  priceUSD: number;
  image: string;
  category: string;
  tags: string[];
  stock: number;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  txHash: string;
  items: CartItem[];
  total: number;
  timestamp: number;
  status: "pending" | "confirmed" | "failed";
  buyer: string;
}
