export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-foreground font-bold">
                T
              </div>
              <span className="text-xl font-bold">TechCorp</span>
            </div>
            <p className="text-background/70 text-sm">Solusi digital terdepan untuk transformasi bisnis modern Anda.</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Produk</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <a href="#" className="hover:text-background transition">
                  Konsultasi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Cloud
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Security
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Analytics
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <a href="#" className="hover:text-background transition">
                  Tentang
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Karir
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Email: info@techcorp.id</li>
              <li>Phone: +62 21 1234 5678</li>
              <li>Address: Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/70">&copy; 2025 TechCorp. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-background/70 hover:text-background transition">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-background/70 hover:text-background transition">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-background/70 hover:text-background transition">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
