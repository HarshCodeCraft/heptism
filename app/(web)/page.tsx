import FeatureSection from "./Home/FeatureSection";
import Hero from "./Home/Hero";
import LetsCreate from "./Home/LetsCreate";
import MarketingAgency from "./Home/MarketingAgency";
import PricingPlan from "./Home/PricingPlan";
import Strip from "./Home/Strip";
import Testimonial from "./Home/Testimonial";
import Tools from "./Home/Tools";
import Trusted from "./Home/Trusted";

export default function Page() {
  return (
    <>
      <Hero heading="hello"/>
      <Strip />
      <FeatureSection />
      <PricingPlan />
      <Trusted />
      <MarketingAgency />
      <Tools />
      <Testimonial />
      <Strip />
      <LetsCreate />
      <Strip />
      
    </>
  );
}
