import React from "react";
import Hero from "../Home/Hero";
import AgencySection from "./AgencySection";
import OurWorking from "./OurWorking";
import MeetOurTeam from "./MeetOurTeam";
import JoinOurTeam from "./JoinOurTeam";
import Strip from "../Home/Strip";
import LetsCreate from "../Home/LetsCreate";

const AboutUs = () => {
  return (
    <>
      <Hero heading="20x Faster" />
      <AgencySection />
      <OurWorking />
      <MeetOurTeam />
      <JoinOurTeam />
      <Strip />
      <LetsCreate />
      <Strip />
    </>
  );
};

export default AboutUs;
