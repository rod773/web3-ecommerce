"use client";

import { motion } from "framer-motion";
import { useAccount, useBalance, useEnsName } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Wallet, Copy, ExternalLink, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";

export default function ProfilePage() {
  const { isConnected, address, chain } = useAccount();
  const { data: balance } = useBalance({ address });
  const { data: ensName } = useEnsName({ address });
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Wallet className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Connect Your Wallet</h2>
        <p className="text-muted-foreground mb-6">
          Connect to view your profile and order history.
        </p>
        <ConnectButton />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-2xl">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-8"
      >
        Profile
      </motion.h1>

      {/* Wallet card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-violet-400" />
              Wallet
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {ensName && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">ENS Name</p>
                <p className="font-semibold text-violet-400">{ensName}</p>
              </div>
            )}

            <div>
              <p className="text-xs text-muted-foreground mb-1">Address</p>
              <div className="flex items-center gap-2">
                <code className="text-sm font-mono bg-zinc-800 rounded px-2 py-1 flex-1 truncate">
                  {address}
                </code>
                <Button size="icon" variant="ghost" onClick={copyAddress} aria-label="Copy address">
                  <Copy className="h-3.5 w-3.5" />
                </Button>
                <a
                  href={`https://etherscan.io/address/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View on Etherscan"
                >
                  <Button size="icon" variant="ghost">
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </a>
              </div>
              {copied && <p className="text-xs text-green-500 mt-1">Copied!</p>}
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Balance</p>
                <p className="font-semibold">
                  {balance
                    ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}`
                    : "Loading..."}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-1">Network</p>
                <Badge variant="outline">{chain?.name ?? "Unknown"}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Orders placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-violet-400" />
              Order History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Package className="h-10 w-10 mx-auto mb-3 opacity-40" />
              <p className="text-sm">No orders yet.</p>
              <p className="text-xs mt-1">
                Your on-chain purchases will appear here.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
