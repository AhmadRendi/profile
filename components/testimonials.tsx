export default function Testimonials() {
  const testimonials = [
    {
      text: "Transformasi digital yang dilakukan TechCorp sangat impressive. Kami berhasil meningkatkan efisiensi operasional hingga 40%.",
      author: "Rudi Hermawan",
      company: "PT Maju Jaya Indonesia",
      rating: 5,
    },
    {
      text: "Tim mereka sangat profesional dan responsif. Semua solusi yang diberikan sesuai dengan kebutuhan bisnis kami.",
      author: "Dewi Kusuma",
      company: "CV Teknologi Maju",
      rating: 5,
    },
    {
      text: "Layanan pelanggan luar biasa, solusi teknologi yang inovatif. Highly recommended untuk semua perusahaan yang serius.",
      author: "Ahmad Rizki",
      company: "PT Digital Indonesia",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Testimoni Klien</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kepuasan klien adalah bukti nyata dari kualitas layanan kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-background border border-border rounded-xl p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-accent">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-bold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
