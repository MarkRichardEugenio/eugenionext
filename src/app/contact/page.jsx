

import Header from "../components/header"
import { Mail, MapPin, Instagram, Twitter } from "lucide-react"
import { Button } from "../components/ui/button"
import { Card } from "../components/ui/card"


export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-foreground">GET IN TOUCH</h1>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-6 bg-card border-border">
              <Mail className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">EMAIL US</h3>
              <p className="text-muted-foreground mb-4">For general inquiries, orders, or collaborations</p>
              <a href="mailto:hello@tuffwear.com" className="text-primary hover:underline font-medium">
                hello@tuffwear.com
              </a>
            </Card>

            <Card className="p-6 bg-card border-border">
              <MapPin className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">LOCATION</h3>
              <p className="text-muted-foreground">
                Los Angeles, CA
                <br />
                United States
              </p>
            </Card>
          </div>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">FOLLOW THE MOVEMENT</h2>
            <div className="flex gap-4">
              <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                <Instagram className="h-5 w-5" />
                @tuffwear
              </Button>
              <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                <Twitter className="h-5 w-5" />
                @tuffwear
              </Button>
            </div>
          </section>

          <section className="bg-card border border-border rounded-lg p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">CUSTOMER SUPPORT</h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-bold text-foreground mb-1">Shipping & Returns</h3>
                <p>Free shipping on orders over $75. 30-day return policy on all items.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Order Tracking</h3>
                <p>Track your order status at support@tuffwear.com with your order number.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Wholesale Inquiries</h3>
                <p>Interested in stocking TUFF? Email wholesale@tuffwear.com</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
