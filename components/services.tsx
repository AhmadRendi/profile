export default function Services() {
  const services = [
    {
      icon: "🚀",
      title: "Transformasi Digital",
      description: "Ubah bisnis Anda dengan strategi digital yang komprehensif dan implementasi teknologi modern.",
    },
    {
      icon: "💼",
      title: "Konsultasi Bisnis",
      description: "Dapatkan wawasan mendalam tentang peluang pertumbuhan dan optimasi operasional perusahaan Anda.",
    },
    {
      icon: "🔒",
      title: "Keamanan Cyber",
      description: "Lindungi aset digital Anda dengan solusi keamanan berlapis dan monitoring 24/7.",
    },
    {
      icon: "📊",
      title: "Analitik Data",
      description: "Manfaatkan kekuatan data untuk mengambil keputusan bisnis yang lebih baik dan strategis.",
    },
    {
      icon: "☁️",
      title: "Cloud Solutions",
      description: "Migrasi ke cloud dengan aman dan optimalkan infrastruktur IT untuk skalabilitas maksimal.",
    },
    {
      icon: "🤖",
      title: "AI & Automation",
      description:
        "Implementasikan artificial intelligence untuk meningkatkan efisiensi dan produktivitas operasional.",
    },
  ]

  return (
    <section id="services" className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Layanan Kami</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Solusi lengkap untuk semua kebutuhan teknologi dan transformasi digital perusahaan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-background border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/50 transition"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
