import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PersonalProfile from "@/components/PersonalProfile";
import Education from "@/components/Education";
import ProfessionalDetails from "@/components/ProfessionalDetails";
import Hobbies from "@/components/Hobbies";
import FamilyBackground from "@/components/FamilyBackground";
import GaneshaVideo from "@/components/GaneshaVideo";
import FamilyValues from "@/components/FamilyValues";
import PhotoGallery from "@/components/PhotoGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Header />
        <Hero />
        <PersonalProfile />
        <Education />
        <ProfessionalDetails />
        <Hobbies />
        <FamilyBackground />
        <GaneshaVideo />
        <FamilyValues />
        <PhotoGallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
