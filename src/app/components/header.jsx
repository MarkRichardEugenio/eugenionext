

"use client"


import { ShoppingBag } from "lucide-react"
import { Button } from "./ui/button"
import Link from "next/link"

export function Header({ cartCount, onCartClick }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/">
            <h1 className="text-3xl font-bold tracking-tighter text-foreground cursor-pointer hover:text-primary transition-colors">
              TUFF
            </h1>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              SHOP
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              ABOUT
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              CONTACT
            </Link>
          </nav>
        </div>
        <Button variant="ghost" size="icon" className="relative" onClick={onCartClick}>
          <ShoppingBag className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </Button>
      </div>
    </header>
  )
}

export default Header
