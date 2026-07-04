export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 px-4 py-20"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Solusi <span className="text-primary">Digital</span> Terdepan Untuk Bisnis Anda
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl">
            Kami membantu perusahaan transformasi digital dengan teknologi terkini dan strategi inovatif untuk mencapai
            kesuksesan di era modern.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold">
              Mulai Sekarang
            </button>
            <button className="px-8 py-3 border-2 border-primary text-primary hover:bg-primary/10 rounded-lg transition font-semibold">
              Pelajari Lebih
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-primary to-accent overflow-hidden shadow-lg">
            <img src="/digital-technology-business-solutions-modern-offic.jpg" alt="Solusi Digital" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
