"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAccount, useSendTransaction } from "wagmi";
import { parseEther } from "viem";
import { CheckCircle2, XCircle, Loader2, Wallet } from "lucide-react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

type TxStatus = "idle" | "pending" | "confirmed" | "failed";

// Replace with your actual store wallet address
const STORE_WALLET = "0x0000000000000000000000000000000000000000" as `0x${string}`;

export default function CheckoutPage() {
  const { isConnected, address } = useAccount();
  const { items, totalPrice, clearCart } = useCartStore();
  const [txStatus, setTxStatus] = useState<TxStatus>("idle");
  const [txHash, setTxHash] = useState<string | null>(null);

  const { sendTransaction } = useSendTransaction();

  const handleCheckout = () => {
    if (!isConnected || items.length === 0) return;

    setTxStatus("pending");
    sendTransaction(
      {
        to: STORE_WALLET,
        value: parseEther(totalPrice().toFixed(18)),
      },
      {
        onSuccess: (hash) => {
          setTxHash(hash);
          setTxStatus("confirmed");
          clearCart();
        },
        onError: () => {
          setTxStatus("failed");
        },
      }
    );
  };

  if (items.length === 0 && txStatus !== "confirmed") {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground mb-4">Your cart is empty.</p>
        <Link href="/shop">
          <Button className="bg-violet-600 hover:bg-violet-700">Go to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-lg">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-8"
      >
        Checkout
      </motion.h1>

      <AnimatePresence mode="wait">
        {txStatus === "confirmed" ? (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>
            <p className="text-muted-foreground mb-4">
              Your transaction was submitted on-chain.
            </p>
            {txHash && (
              <p className="text-xs text-muted-foreground break-all bg-card rounded-lg p-3 mb-6">
                Tx: {txHash}
              </p>
            )}
            <Link href="/shop">
              <Button className="bg-violet-600 hover:bg-violet-700">Back to Shop</Button>
            </Link>
          </motion.div>
        ) : txStatus === "failed" ? (
          <motion.div
            key="failed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Transaction Failed</h2>
            <p className="text-muted-foreground mb-6">
              Something went wrong. Your cart is still intact.
            </p>
            <Button
              onClick={() => setTxStatus("idle")}
              className="bg-violet-600 hover:bg-violet-700"
            >
              Try Again
            </Button>
          </motion.div>
        ) : (
          <motion.div key="checkout" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Wallet step */}
            <div className="rounded-xl border border-border bg-card p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-8 w-8 rounded-full bg-violet-600/20 flex items-center justify-center">
                  <Wallet className="h-4 w-4 text-violet-400" />
                </div>
                <h2 className="font-semibold">1. Connect Wallet</h2>
              </div>
              {isConnected ? (
                <p className="text-sm text-green-500 font-medium">
                  ✓ Connected: {address?.slice(0, 6)}...{address?.slice(-4)}
                </p>
              ) : (
                <div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Connect your wallet to pay with ETH.
                  </p>
                  <ConnectButton />
                </div>
              )}
            </div>

            {/* Order summary */}
            <div className="rounded-xl border border-border bg-card p-6 mb-6">
              <h2 className="font-semibold mb-4">2. Order Summary</h2>
              <div className="space-y-2 text-sm">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-muted-foreground">
                    <span className="truncate max-w-[200px]">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span>{(item.product.price * item.quantity).toFixed(4)} ETH</span>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="text-violet-400">{totalPrice().toFixed(4)} ETH</span>
              </div>
            </div>

            {/* Pay button */}
            <Button
              size="lg"
              className="w-full bg-violet-600 hover:bg-violet-700"
              disabled={!isConnected || txStatus === "pending"}
              onClick={handleCheckout}
            >
              {txStatus === "pending" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Confirming Transaction...
                </>
              ) : (
                `Pay ${totalPrice().toFixed(4)} ETH`
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center mt-3">
              Transaction will be signed by your wallet and submitted on-chain.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
