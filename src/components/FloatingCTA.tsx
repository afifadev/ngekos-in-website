import { MessageCircle } from "lucide-react";

const FloatingCTA = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/628388603780?text=Halo%20Ngekos.in!%20Saya%20tertarik%20untuk%20info%20kamar%20kos.", "_blank");
  };

  return (
    <button
      onClick={handleWhatsApp}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 gradient-sage text-primary-foreground rounded-full shadow-elevated hover:shadow-card hover:scale-105 transition-all duration-300 group"
      aria-label="Chat WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="font-semibold text-sm hidden sm:inline">Chat Sekarang</span>
      
      {/* Pulse effect */}
      <span className="absolute inset-0 rounded-full gradient-sage animate-ping opacity-20" />
    </button>
  );
};

export default FloatingCTA;
