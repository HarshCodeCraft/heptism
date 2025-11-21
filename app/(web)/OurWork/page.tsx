import Hero from "../Home/Hero";
import LetsCreate from "../Home/LetsCreate";
import Strip from "../Home/Strip";
import FAQ from "./FAQ";
import RecentProject from "./RecentProject";
export default function OurServices() {
  return (
    <>
      <Hero heading="Our Work" />
      <Strip />
      <RecentProject />

      <FAQ />
      <Strip />
      <LetsCreate />
      <Strip />
    </>
  );
}
