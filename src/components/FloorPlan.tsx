import { Home, Users, User } from "lucide-react";

const FloorPlan = () => {
  const leftRooms = [
    { id: 1, type: "Standard", label: "S1" },
    { id: 2, type: "Standard", label: "S2" },
    { id: 3, type: "Family", label: "F1" },
    { id: 4, type: "Family", label: "F2" },
    { id: 5, type: "Family", label: "F3" },
  ];

  const rightRooms = [
    { id: 6, type: "Standard", label: "S3" },
    { id: 7, type: "Standard", label: "S4" },
    { id: 8, type: "Standard", label: "S5" },
    { id: 9, type: "Family", label: "F4" },
    { id: 10, type: "Family", label: "F5" },
  ];

  const RoomBox = ({ room }: { room: { id: number; type: string; label: string } }) => (
    <div
      className={`relative p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 cursor-pointer ${
        room.type === "Family"
          ? "bg-primary/10 border-primary hover:bg-primary/20"
          : "bg-secondary border-border hover:bg-accent"
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        {room.type === "Family" ? (
          <Users className="w-5 h-5 text-primary" />
        ) : (
          <User className="w-5 h-5 text-muted-foreground" />
        )}
        <span className="text-xs font-bold text-muted-foreground">{room.label}</span>
      </div>
      <p className="text-xs font-medium text-foreground">{room.type}</p>
    </div>
  );

  return (
    <section id="denah" className="py-20 gradient-sage-light">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-card text-foreground rounded-full text-sm font-medium mb-4 shadow-soft">
            Denah Kos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Layout <span className="text-gradient-sage">Ngekos.in</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            10 kamar berhadapan dengan koridor tengah yang luas dan nyaman
          </p>
        </div>

        {/* Floor Plan */}
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-8">
            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-secondary border border-border rounded" />
                <span className="text-sm text-muted-foreground">Standard Room (5)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-primary/20 border-2 border-primary rounded" />
                <span className="text-sm text-muted-foreground">Family Room (5)</span>
              </div>
            </div>

            {/* Floor Plan Grid */}
            <div className="relative">
              {/* Entrance */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 px-6 py-2 bg-sage-700 text-primary-foreground rounded-full">
                  <Home className="w-4 h-4" />
                  <span className="text-sm font-medium">Pintu Masuk</span>
                </div>
              </div>

              {/* Rooms Grid */}
              <div className="grid grid-cols-2 gap-6">
                {/* Left Side */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-muted-foreground text-center mb-2">SISI KIRI</p>
                  {leftRooms.map((room) => (
                    <RoomBox key={room.id} room={room} />
                  ))}
                </div>

                {/* Right Side */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-muted-foreground text-center mb-2">SISI KANAN</p>
                  {rightRooms.map((room) => (
                    <RoomBox key={room.id} room={room} />
                  ))}
                </div>
              </div>

              {/* Corridor Label */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-px h-64 bg-border mx-auto" />
              </div>
            </div>

            {/* Bottom Info */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-primary">10</p>
                  <p className="text-xs text-muted-foreground">Total Kamar</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">5</p>
                  <p className="text-xs text-muted-foreground">Standard Room</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">5</p>
                  <p className="text-xs text-muted-foreground">Family Room</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">2</p>
                  <p className="text-xs text-muted-foreground">Lantai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FloorPlan;
