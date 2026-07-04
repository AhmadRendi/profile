export default function Team() {
  const team = [
    {
      name: "Budi Santoso",
      role: "CEO & Founder",
      image: "/professional-business-man-executive-portrait.jpg",
    },
    {
      name: "Siti Nurhaliza",
      role: "CTO & Lead Developer",
      image: "/professional-woman-tech-executive-portrait.jpg",
    },
    {
      name: "Ardi Wijaya",
      role: "Head of Consulting",
      image: "/professional-business-consultant-man-portrait.jpg",
    },
    {
      name: "Eka Putri",
      role: "Director of Operations",
      image: "/professional-business-woman-operations-director.jpg",
    },
  ]

  return (
    <section id="team" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Tim Kami</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Para profesional berpengalaman siap membawa perusahaan Anda menuju kesuksesan digital.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="relative mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
              <p className="text-sm text-primary font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
