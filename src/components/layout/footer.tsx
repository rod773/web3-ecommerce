import Link from "next/link";
import Image from "next/image";
import { Code2, X } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background mt-auto">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <Image src="/logo.svg" alt="Web3Shop logo" width={28} height={28} className="h-7 w-7" />
              <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
                Web3Shop
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              The premier destination for Web3 gear and digital lifestyle products. Pay with crypto.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-3 text-sm">Navigation</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link></li>
              <li><Link href="/cart" className="hover:text-foreground transition-colors">Cart</Link></li>
              <li><Link href="/profile" className="hover:text-foreground transition-colors">Profile</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-3 text-sm">Community</h3>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="GitHub" className="text-muted-foreground hover:text-foreground transition-colors">
                <Code2 className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Twitter / X" className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Web3Shop. All rights reserved. Payments processed on-chain.
        </div>
      </div>
    </footer>
  );
}
