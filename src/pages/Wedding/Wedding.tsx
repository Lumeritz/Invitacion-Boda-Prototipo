import DressCode from "../../components/DressCode/DressCode";
import Footer from "../../components/Footer/Footer";
import Gallery from "../../components/Gallery/Gallery";
import Hero from "../../components/Hero/Hero";
import Locations from "../../components/Locations/Locations";
import MusicPlayer from "../../components/MusicPlayer/MusicPlayer";
import ParentsSection from "../../components/ParentsSection/ParentsSection";
import RSVP from "../../components/RSVP/RSVP";
import SelfieStation from "../../components/SelfieStation/SelfieStation";

const Wedding = () => {
  return (
    <main
      className="w-full min-h-screen bg-lumeritz-pearl text-lumeritz-emerald font-sans 
      overflow-x-hidden"
    >
      <Hero />

      <ParentsSection />
      <Locations />
      <DressCode />
      <Gallery />
      <RSVP />
      <SelfieStation />
      <Footer />

      <MusicPlayer />
    </main>
  );
};

export default Wedding;
