"use client";

import { use } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Package, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { products } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart-store";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products.find((p) => p.id === id);
  const addItem = useCartStore((s) => s.addItem);

  if (!product) notFound();

  return (
    <div className="container mx-auto px-4 py-10">
      <Link href="/shop">
        <Button variant="ghost" size="sm" className="mb-6">
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back to Shop
        </Button>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-900"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col"
        >
          <Badge className="w-fit mb-3 bg-violet-600">{product.category}</Badge>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating} · {product.reviews} reviews
            </span>
          </div>

          <p className="text-muted-foreground mb-6">{product.description}</p>

          <Separator className="mb-6" />

          {/* Price */}
          <div className="mb-6">
            <p className="text-3xl font-bold text-violet-400">{product.price} ETH</p>
            <p className="text-sm text-muted-foreground mt-1">≈ ${product.priceUSD} USD</p>
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
            <Package className="h-4 w-4" />
            <span>{product.stock} in stock</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {product.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                #{tag}
              </Badge>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              size="lg"
              className="flex-1 bg-violet-600 hover:bg-violet-700"
              onClick={() => addItem(product)}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
            <Link href="/checkout" className="flex-1">
              <Button size="lg" variant="outline" className="w-full">
                Buy Now
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
