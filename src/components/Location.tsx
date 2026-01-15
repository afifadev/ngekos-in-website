import { MapPin, Navigation, Phone, Clock } from "lucide-react";
import { Button } from "./ui/button";

const Location = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/628388603780?text=Halo%20Ngekos.in!%20Saya%20mau%20tanya%20lokasi%20kos.", "_blank");
  };

  return (
    <section id="lokasi" className="py-20 bg-background">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Lokasi
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Mudah <span className="text-gradient-sage">Dijangkau</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Lokasi strategis, dekat dengan fasilitas umum
          </p>
        </div>

        {/* Location Card */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card overflow-hidden">
            {/* Map Placeholder */}
            <div className="h-64 bg-sage-100 relative flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary-foreground" />
                </div>
                <p className="text-sage-700 font-medium">Ngekos.in</p>
                <p className="text-sage-600 text-sm">Lokasi Strategis</p>
              </div>
              {/* Decorative circles */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-32 h-32 border-2 border-primary/20 rounded-full animate-pulse-soft" />
                <div className="absolute w-48 h-48 border-2 border-primary/10 rounded-full animate-pulse-soft" style={{ animationDelay: "1s" }} />
                <div className="absolute w-64 h-64 border-2 border-primary/5 rounded-full animate-pulse-soft" style={{ animationDelay: "2s" }} />
              </div>
            </div>

            {/* Info */}
            <div className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Address */}
                <div>
                  <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Alamat
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Jl. Dewi Sartika, Kelurahan Birobuli Utara,
                    <br />
                    Kecamatan Palu Selatan
                    <br />
                    Kode Pos 94231
                  </p>
                </div>

                {/* Contact & Hours */}
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                      <Phone className="w-5 h-5 text-primary" />
                      Kontak
                    </h3>
                    <p className="text-muted-foreground text-sm">+62 838-860-3780</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      Jam Operasional
                    </h3>
                    <p className="text-muted-foreground text-sm">Setiap hari, 08.00 - 21.00 WIB</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleWhatsApp}
                  className="flex-1 gradient-sage text-primary-foreground py-6 rounded-xl font-semibold"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Tanya Lokasi via WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
