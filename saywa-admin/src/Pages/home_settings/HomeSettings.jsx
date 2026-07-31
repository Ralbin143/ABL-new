import React from "react";
import HomeHeroSection from "./components/HomeHeroSection";
import HomeServicesSection from "./components/HomeServicesSection";
import HomeContactSection from "./components/HomeContactSection";

function HomeSettings() {
  return (
    <div className="main-containers">
      <div>
        <HomeHeroSection />
      </div>
      <hr />
      <div>
        <HomeServicesSection />
      </div>
      <hr />
      <div>
        <HomeContactSection />
      </div>
    </div>
  );
}

export default HomeSettings;
