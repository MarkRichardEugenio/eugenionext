import { ProductCard } from "./product-cart"


const products = [
  {
    id: "1",
    name: "TUFF CLASSIC TEE",
    price: 45,
    image: "/black-streetwear-tshirt-with-bold-logo.jpg",
    description: "Premium heavyweight cotton",
  },
  {
    id: "2",
    name: "URBAN LEGENDS TEE",
    price: 45,
    image: "/black-graphic-tshirt-urban-design.jpg",
    description: "Limited edition graphic",
  },
  {
    id: "3",
    name: "STREET KING TEE",
    price: 50,
    image: "/oversized-black-tshirt-streetwear.jpg",
    description: "Oversized fit",
  },
  {
    id: "4",
    name: "CONCRETE JUNGLE TEE",
    price: 45,
    image: "/black-tshirt-city-graphic.jpg",
    description: "City-inspired design",
  },
  {
    id: "5",
    name: "REBEL SOUL TEE",
    price: 48,
    image: "/distressed-black-tshirt-streetwear.jpg",
    description: "Distressed finish",
  },
  {
    id: "6",
    name: "NIGHT RIDER TEE",
    price: 45,
    image: "/black-tshirt-motorcycle-graphic.jpg",
    description: "Vintage wash",
  },
]

export function ProductGrid({ onAddToCart }) {
  return (
    <section id="shop" className="py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-12 text-balance">LATEST DROPS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  )
}
