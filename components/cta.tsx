export default function CTA() {
  return (
    <section id="contact" className="py-20 px-4 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Siap Transformasi Bisnis Anda?</h2>
        <p className="text-lg mb-8 opacity-90">
          Hubungi tim kami hari ini untuk konsultasi gratis dan temukan solusi terbaik untuk perusahaan Anda.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:bg-primary-foreground/90 transition font-semibold">
            Hubungi Kami Sekarang
          </button>
          <button className="px-8 py-3 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 rounded-lg transition font-semibold">
            Jadwalkan Demo
          </button>
        </div>
      </div>
    </section>
  )
}
