import React from "react";
import HeroSection from "../Component/Home/HeroSection";
import Features from "../Component/Home/Features";
import CTASection from "../Component/Home/CTASection";
import ProcessFlow from "../Component/Home/ProcessFlow"
import VitalMapLive from "../Component/Home/VitalMapLive"
import WhyHemoGrid from "../Component/Home/EchoTicker"
import ImpactStats from "../Component/Home/ImpactStats";
import LiveCityPulse from "../Component/Home/LiveCityPulse"
import DonorTiers from "../Component/Home/DonorTiers"
import FeatureSpotlightSearch from "../Component/Home/featurespotlight"
import CallToActionBanner from "../Component/Home/CallToAction"
import TestimonialCarousel  from "../Component/Home/Testimonial"

 function Homepage() {
  return (
    <div>
      <HeroSection />
      {/* <Features /> */}
      {/* <CTASection /> */}
      <ProcessFlow/>
      <VitalMapLive/>
      <WhyHemoGrid/>
      <ImpactStats/>
      <LiveCityPulse/>
      <DonorTiers/>
      <FeatureSpotlightSearch/>
      <TestimonialCarousel />
      <CallToActionBanner/>
    </div>
  );
}
export default Homepage;