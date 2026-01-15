import { MessageCircle, Sparkles, Home, Wifi } from "lucide-react";
import { Button } from "./ui/button";

const Hero = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/628388603780?text=Halo%20Ngekos.in!%20Saya%20tertarik%20untuk%20info%20kamar%20kos.", "_blank");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 gradient-sage-light" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-sage-200 rounded-full blur-3xl opacity-60 animate-float" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-sage-300 rounded-full blur-3xl opacity-40 animate-float-delayed" />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-sage-100 rounded-full blur-2xl opacity-50" />

      <div className="container relative z-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full shadow-soft mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Kos Nyaman untuk Jiwa Muda</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="text-foreground">Tempat Tinggal</span>
            <br />
            <span className="text-gradient-sage">Cozy & Affordable</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Nggak perlu ribet cari kos! Ngekos.in hadir dengan kamar nyaman, WiFi kenceng, 
            dan harga yang ramah di kantong mahasiswa & keluarga muda. 🌿
          </p>

          {/* Quick Info Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full shadow-soft">
              <Home className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">10 Kamar Tersedia</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full shadow-soft">
              <Wifi className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">WiFi Gratis</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-primary rounded-full">
              <span className="text-sm font-medium text-primary-foreground">Mulai Rp1 Juta/bulan</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Button
              onClick={handleWhatsApp}
              size="lg"
              className="gradient-sage text-primary-foreground px-8 py-6 text-lg font-semibold rounded-2xl shadow-elevated hover:shadow-card hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat WhatsApp Sekarang
            </Button>
            <p className="text-sm text-muted-foreground mt-4">Fast response, langsung dibalas! 💬</p>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
