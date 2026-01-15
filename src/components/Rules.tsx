import { Clock, Users, Volume2, Cigarette, PawPrint, AlertCircle } from "lucide-react";

const rules = [
  {
    icon: Clock,
    title: "Jam Malam",
    description: "Pintu gerbang tutup jam 23.00",
  },
  {
    icon: Users,
    title: "Tamu",
    description: "Tamu wajib lapor & max jam 21.00",
  },
  {
    icon: Volume2,
    title: "Ketenangan",
    description: "Jaga ketenangan setelah jam 22.00",
  },
  {
    icon: Cigarette,
    title: "No Smoking",
    description: "Dilarang merokok di dalam kamar",
  },
  {
    icon: PawPrint,
    title: "No Pets",
    description: "Tidak boleh membawa hewan peliharaan",
  },
  {
    icon: AlertCircle,
    title: "Kebersihan",
    description: "Jaga kebersihan area bersama",
  },
];

const Rules = () => {
  return (
    <section id="peraturan" className="py-20 gradient-sage-light">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-card text-foreground rounded-full text-sm font-medium mb-4 shadow-soft">
            Peraturan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Aturan <span className="text-gradient-sage">Simpel</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Biar nyaman bareng, yuk patuhi beberapa aturan sederhana ini
          </p>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {rules.map((rule, index) => {
            const Icon = rule.icon;
            return (
              <div
                key={rule.title}
                className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-10 h-10 bg-sage-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-sage-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-0.5">{rule.title}</h3>
                  <p className="text-xs text-muted-foreground">{rule.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Rules;
