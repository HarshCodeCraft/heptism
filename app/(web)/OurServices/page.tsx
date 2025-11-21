import Hero from "../Home/Hero";
import LetsCreate from "../Home/LetsCreate";
import Strip from "../Home/Strip";
import Testimonial from "../Home/Testimonial";
import DevelopmentSection from "./DevelopmentSeciton";
export default function OurServices() {
  return (
    <>
      <Hero heading="Services" />
      <Strip />
      <DevelopmentSection />
      <Testimonial />
      <Strip />
      <LetsCreate />
      <Strip />
    </>
  );
}
