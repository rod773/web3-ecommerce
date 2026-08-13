# Web3 E-Commerce App Prompt

> Create a full-stack Web3 e-commerce application using the following stack:
>
> - **Framework:** Next.js 14 (App Router)
> - **UI Components:** shadcn/ui
> - **Package Manager:** Yarn
> - **Animations:** Framer Motion
> - **Web3:** wagmi + viem + RainbowKit (or ConnectKit) for wallet connection and on-chain interactions

## Project structure and features to include:

### 1. Project scaffold
- Initialize with `yarn create next-app` using TypeScript and App Router
- Install and configure shadcn/ui with a dark/light theme toggle
- Set up Framer Motion for page transitions and component animations
- Set up wagmi + RainbowKit for wallet connection (support MetaMask, WalletConnect, Coinbase Wallet)

### 2. Pages
- `/` — Landing/home page with animated hero section, featured products
- `/shop` — Product listing grid with filter sidebar
- `/product/[id]` — Product detail page with add-to-cart and buy-now (crypto payment)
- `/cart` — Cart page with order summary
- `/checkout` — Checkout flow: connect wallet → confirm transaction → success
- `/profile` — User's wallet address, past orders (on-chain or indexed)

### 3. Web3 functionality
- Connect/disconnect wallet via RainbowKit
- Display connected wallet address and ENS name (if available)
- Accept payment in ETH or ERC-20 tokens (e.g., USDC) via a smart contract call
- Show transaction status (pending, confirmed, failed) with toast notifications

### 4. UI/UX
- Use shadcn/ui components: Button, Card, Dialog, Sheet, Badge, Toast, Separator
- Animate page transitions with Framer Motion `AnimatePresence`
- Animate product cards on hover and scroll with `motion.div` variants
- Responsive mobile-first layout

### 5. State management
- Cart state via Zustand or React Context
- Wallet/chain state via wagmi hooks (`useAccount`, `useBalance`, `useSendTransaction`)

### 6. Folder structure

```
src/
  app/           # Next.js App Router pages
  components/    # Reusable UI components
    ui/          # shadcn/ui components
    web3/        # Wallet connect, transaction components
    shop/        # Product card, cart, checkout components
  hooks/         # Custom React + wagmi hooks
  lib/           # Utility functions, wagmi config, contract ABIs
  store/         # Zustand store (cart, UI state)
  types/         # TypeScript interfaces
```

Start by scaffolding the project, installing all dependencies, and creating the base layout with a navbar (logo, nav links, wallet connect button, cart icon) and footer. Apply Framer Motion entrance animations to the navbar and hero section.
