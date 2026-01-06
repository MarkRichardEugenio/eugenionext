import Header from "../components/header"

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-foreground">ABOUT TUFF</h1>

          <div className="space-y-8 text-muted-foreground">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">OUR STORY</h2>
              <p className="text-lg leading-relaxed">
                TUFF was born from the streets, inspired by the raw energy and authentic expression of urban culture. We
                create streetwear that speaks to those who refuse to blend in, who stand tall in their individuality,
                and who wear their confidence like armor.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">OUR MISSION</h2>
              <p className="text-lg leading-relaxed">
                We believe clothing is more than fabric—it's a statement. Every TUFF piece is designed to empower, to
                challenge the ordinary, and to celebrate the bold spirit of street culture. We're not just making
                t-shirts; we're crafting wearable art for the fearless.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">QUALITY & CRAFT</h2>
              <p className="text-lg leading-relaxed">
                Each TUFF garment is crafted with premium materials and attention to detail. We use heavyweight cotton,
                durable stitching, and bold graphics that won't fade. Our designs are made to last as long as your
                attitude—which is forever.
              </p>
            </section>

            <section className="pt-8 border-t border-border">
              <p className="text-xl font-bold text-foreground">STAY TUFF. STAY TRUE.</p>
            </section>
          </div>
        </div>
      </main>
    </>
  )
}
