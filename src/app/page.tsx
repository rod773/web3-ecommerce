"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/product-card";
import { products } from "@/lib/products";

const features = [
  {
    icon: Zap,
    title: "Instant Payments",
    description: "Pay directly with ETH or any ERC-20 token. No middlemen, no chargebacks.",
  },
  {
    icon: Shield,
    title: "On-Chain Verified",
    description: "Every purchase is recorded on-chain. Your ownership is permanent and verifiable.",
  },
  {
    icon: Globe,
    title: "Global Access",
    description: "Anyone with a wallet can shop. No credit cards, no borders, no restrictions.",
  },
];

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-36">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-violet-600/10 blur-3xl" />
          <div className="absolute top-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-cyan-500/5 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block mb-4 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-400">
              Web3-Native Shopping
            </span>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Shop with{" "}
              <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
                Crypto
              </span>
              <br />
              Own it Forever
            </h1>

            <p className="max-w-xl mx-auto text-lg text-muted-foreground mb-8">
              The premier destination for Web3 gear. Every transaction lives on-chain.
              Connect your wallet and start shopping.
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link href="/shop">
                <Button size="lg" className="bg-violet-600 hover:bg-violet-700">
                  Explore Shop
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/profile">
                <Button size="lg" variant="outline">
                  View Profile
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border/40 bg-card/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/20 text-violet-400">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Featured Products</h2>
              <p className="text-sm text-muted-foreground mt-1">Hand-picked for the Web3 community</p>
            </div>
            <Link href="/shop">
              <Button variant="ghost" size="sm">
                View all <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
