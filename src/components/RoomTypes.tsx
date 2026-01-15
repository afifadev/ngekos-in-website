import { Users, User, Wifi, BedDouble, Bath, Fan, Check } from "lucide-react";
import { Button } from "./ui/button";

const rooms = [
  {
    type: "Standard Room",
    price: "Rp1.000.000",
    period: "/bulan",
    description: "Cocok untuk mahasiswa atau pekerja yang butuh space personal",
    icon: User,
    available: 5,
    features: [
      "Kamar 3x3 meter",
      "Kasur single",
      "Lemari pakaian",
      "Meja belajar",
      "WiFi included",
      "Kamar mandi dalam",
    ],
    highlight: false,
  },
  {
    type: "Family Room",
    price: "Rp2.200.000",
    period: "/bulan",
    description: "Ideal untuk pasangan atau keluarga kecil yang butuh ruang lebih",
    icon: Users,
    available: 5,
    features: [
      "Kamar 4x4 meter",
      "Kasur double",
      "Lemari besar",
      "Meja & kursi",
      "WiFi included",
      "Kamar mandi dalam",
      "Dapur mini",
    ],
    highlight: true,
  },
];

const RoomTypes = () => {
  const handleWhatsApp = (roomType: string) => {
    const message = `Halo Ngekos.in! Saya tertarik dengan ${roomType}. Bisa info lebih lanjut?`;
    window.open(`https://wa.me/628388603780?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="rooms" className="py-20 bg-background">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Pilihan Kamar
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Temukan Kamar <span className="text-gradient-sage">Impianmu</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Dua tipe kamar yang bisa kamu pilih sesuai kebutuhan. Semua sudah termasuk WiFi!
          </p>
        </div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {rooms.map((room, index) => {
            const Icon = room.icon;
            return (
              <div
                key={room.type}
                className={`relative glass-card p-8 hover-lift ${
                  room.highlight ? "ring-2 ring-primary" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {room.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 gradient-sage rounded-full">
                    <span className="text-xs font-semibold text-primary-foreground">Popular Choice ✨</span>
                  </div>
                )}

                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm font-medium">
                    {room.available} tersedia
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">{room.type}</h3>
                <p className="text-muted-foreground text-sm mb-6">{room.description}</p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-extrabold text-gradient-sage">{room.price}</span>
                  <span className="text-muted-foreground">{room.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {room.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handleWhatsApp(room.type)}
                  className={`w-full py-6 rounded-xl font-semibold transition-all duration-300 ${
                    room.highlight
                      ? "gradient-sage text-primary-foreground hover:opacity-90"
                      : "bg-secondary text-secondary-foreground hover:bg-accent"
                  }`}
                >
                  Tanya Sekarang
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RoomTypes;
