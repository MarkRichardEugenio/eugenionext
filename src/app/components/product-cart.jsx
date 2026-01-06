"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Card } from "./ui/card"

const sizes = ["S", "M", "L", "XL", "XXL"]

export function ProductCard({ product, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState("M")
  const [isHovered, setIsHovered] = useState(false)

  const handleAddToCart = () => {
    onAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      image: product.image,
    })
  }

  return (
    <Card
      className="group overflow-hidden bg-card border-border"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isHovered && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center gap-2 animate-in fade-in duration-200">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-10 h-10 border-2 font-bold text-sm transition-colors ${
                  selectedSize === size
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-foreground border-border hover:border-primary"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-bold text-lg tracking-tight mb-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">${product.price}</span>
          <Button
            onClick={handleAddToCart}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
          >
            ADD TO CART
          </Button>
        </div>
      </div>
    </Card>
  )
}
