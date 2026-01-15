import { Wifi, Car, ShowerHead, Utensils, Shield, Zap, Wind, Droplets } from "lucide-react";

const facilities = [
  {
    icon: Wifi,
    title: "WiFi Kenceng",
    description: "Internet unlimited 24/7, streaming lancar!",
  },
  {
    icon: Car,
    title: "Parkir Luas",
    description: "Area parkir motor & mobil aman",
  },
  {
    icon: ShowerHead,
    title: "Kamar Mandi Dalam",
    description: "Setiap kamar punya bathroom sendiri",
  },
  {
    icon: Utensils,
    title: "Dapur Bersama",
    description: "Fasilitas masak lengkap & bersih",
  },
  {
    icon: Shield,
    title: "Keamanan 24 Jam",
    description: "CCTV & penjaga malam aktif",
  },
  {
    icon: Zap,
    title: "Listrik Token",
    description: "Bebas atur pemakaian listrikmu",
  },
  {
    icon: Wind,
    title: "Ventilasi Bagus",
    description: "Sirkulasi udara segar & sehat",
  },
  {
    icon: Droplets,
    title: "Air Bersih",
    description: "Air jernih 24 jam nonstop",
  },
];

const Facilities = () => {
  return (
    <section id="fasilitas" className="py-20 bg-background">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Fasilitas
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Lengkap & <span className="text-gradient-sage">Nyaman</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Semua yang kamu butuhkan untuk hidup nyaman ada di sini
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <div
                key={facility.title}
                className="glass-card p-6 text-center hover-lift group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base">{facility.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{facility.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
