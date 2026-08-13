"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cart-store";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
    >
      <Card className="overflow-hidden group h-full flex flex-col">
        <Link href={`/product/${product.id}`}>
          <div className="relative h-48 overflow-hidden bg-zinc-900">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <Badge className="absolute top-2 left-2 bg-violet-600 hover:bg-violet-700">
              {product.category}
            </Badge>
          </div>
        </Link>

        <CardContent className="flex-1 pt-4">
          <Link href={`/product/${product.id}`}>
            <h3 className="font-semibold text-base hover:text-violet-400 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>

          <div className="flex items-center gap-1 mt-2">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-xs text-muted-foreground">
              {product.rating} ({product.reviews})
            </span>
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between">
          <div>
            <p className="font-bold text-violet-400">{product.price} ETH</p>
            <p className="text-xs text-muted-foreground">≈ ${product.priceUSD}</p>
          </div>
          <Button
            size="sm"
            onClick={() => addItem(product)}
            className="bg-violet-600 hover:bg-violet-700"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
