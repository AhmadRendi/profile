export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Tentang <span className="text-primary">TechCorp</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dengan pengalaman lebih dari 15 tahun, kami telah membantu ratusan perusahaan mencapai transformasi digital
            yang sukses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img src="/professional-team-meeting-collaboration-office-wor.jpg" alt="Tim Profesional" className="w-full rounded-2xl shadow-lg" />
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-foreground">Visi Kami</h3>
              <p className="text-muted-foreground">
                Menjadi mitra terpercaya dalam transformasi digital yang memberdayakan bisnis untuk berkembang pesat di
                era teknologi.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-foreground">Misi Kami</h3>
              <p className="text-muted-foreground">
                Memberikan solusi teknologi inovatif yang disesuaikan dengan kebutuhan spesifik setiap klien untuk hasil
                maksimal.
              </p>
            </div>
            <div className="pt-6 space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary rounded-lg flex-shrink-0 flex items-center justify-center text-primary-foreground font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Pengalaman Terbukti</h4>
                  <p className="text-sm text-muted-foreground">
                    15+ tahun melayani berbagai industri dengan hasil yang memuaskan
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary rounded-lg flex-shrink-0 flex items-center justify-center text-primary-foreground font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Tim Ahli</h4>
                  <p className="text-sm text-muted-foreground">
                    Profesional bersertifikat dan berpengalaman di bidangnya
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary rounded-lg flex-shrink-0 flex items-center justify-center text-primary-foreground font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Dukungan 24/7</h4>
                  <p className="text-sm text-muted-foreground">Layanan pelanggan responsif siap membantu kapan saja</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
