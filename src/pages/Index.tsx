import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RoomTypes from "@/components/RoomTypes";
import FloorPlan from "@/components/FloorPlan";
import Facilities from "@/components/Facilities";
import Rules from "@/components/Rules";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <RoomTypes />
      <FloorPlan />
      <Facilities />
      <Rules />
      <Location />
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default Index;
