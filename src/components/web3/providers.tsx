"use client";

import { RainbowKitProvider, darkTheme } from "@rainbow-me/rainbowkit";
import type { AvatarComponent } from "@rainbow-me/rainbowkit";
import { WagmiProvider, useAccount } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Image from "next/image";
import { wagmiConfig } from "@/lib/wagmi-config";
import "@rainbow-me/rainbowkit/styles.css";

const queryClient = new QueryClient();

const WalletAvatar: AvatarComponent = ({ address, ensImage, size }) => {
  const { connector } = useAccount();
  const rkDetails = (connector as { rkDetails?: { iconUrl?: string } } | null | undefined)?.rkDetails;
  const icon = rkDetails?.iconUrl ?? connector?.icon ?? ensImage;

  if (!icon) {
    return (
      <div
        style={{
          alignItems: "center",
          background: "#8b5cf6",
          borderRadius: "9999px",
          color: "#fff",
          display: "flex",
          fontSize: size * 0.5,
          height: size,
          justifyContent: "center",
          width: size,
        }}
      >
        {address.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <div
      style={{
        alignItems: "center",
        borderRadius: "9999px",
        display: "flex",
        height: size,
        justifyContent: "center",
        overflow: "hidden",
        width: size,
      }}
    >
      <Image src={icon} alt="Wallet icon" width={size} height={size} />
    </div>
  );
};

export function Web3Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={darkTheme({ accentColor: "#8b5cf6" })} avatar={WalletAvatar}>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
