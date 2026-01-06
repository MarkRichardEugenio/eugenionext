export function Hero() {
  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background z-10" />
      <img
        src="/urban-streetwear-graffiti-wall.jpg"
        alt="Hero background"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="relative z-20 text-center px-4">
        <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-foreground mb-4 text-balance">
          STAY TUFF
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
          Premium streetwear for those who refuse to blend in
        </p>
        <a
          href="#shop"
          className="inline-block mt-8 px-8 py-4 bg-primary text-primary-foreground font-bold text-sm tracking-wider hover:bg-primary/90 transition-colors"
        >
          SHOP NOW
        </a>
      </div>
    </section>
  )
}
