import CommonBanner from "@/components/Banner/CommonBanner";
import Hero from "@/components/Banner/Hero";
import Industries from "@/components/common/Industry";
import WhoWeAre from "@/components/common/WhoWeAre";
import WhyChooseUs from "@/components/common/WhyChoose";
import Clients from "@/components/Home/Clients";
import { WhoWeAreDataAbout } from "@/data/about/about.dummy";
import { heroData, pageBannerData } from "@/data/banner/commonBanner.dummy";
import { technologyData } from "@/data/technologies.dummy";

export default function AboutPage() {
  return (
    <>
      <Hero data={heroData} />
      <WhoWeAre data={WhoWeAreDataAbout} />
      <WhyChooseUs />
      <Clients data={technologyData} />
      <Industries />

      {/* Rest of page */}
    </>
  );
}