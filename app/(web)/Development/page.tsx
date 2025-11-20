import Hero from "../Home/Hero";
import LetsCreate from "../Home/LetsCreate";
import Strip from "../Home/Strip";
import MainContent from "./MainContent";
import OurExpertise from "./OurExpertise";
import ServiceInclude from "./ServicesInculde";
export default function OurServices() {
  return (
    <>
      <Hero />
      <Strip />
      <MainContent />
      <ServiceInclude />
      <OurExpertise />
      <Strip />
      <LetsCreate />
      <Strip />
    </>
  );
}
