import Hero from "../Home/Hero";
import LetsCreate from "../Home/LetsCreate";
import PricingPlan from "../Home/PricingPlan";
import Strip from "../Home/Strip";
import FAQ from "../OurWork/FAQ";
export default function OurServices() {
  return (
    <>
      <Hero heading="Pricing Plan"/>
      <Strip />
      <PricingPlan />

      <FAQ/>
      <Strip />
      <LetsCreate />
      <Strip />
    </>
  );
}
