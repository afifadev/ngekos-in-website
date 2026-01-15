import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 bg-sage-900">
      <div className="container px-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-sage-100 mb-2">Ngekos.in</h3>
          <p className="text-sage-400 text-sm mb-4">Tempat Tinggal Cozy & Affordable</p>
          <div className="flex items-center justify-center gap-1 text-sage-500 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-sage-400 fill-current" />
            <span>untuk jiwa muda Indonesia</span>
          </div>
          <p className="text-sage-600 text-xs mt-4">© 2024 Ngekos.in. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
