import HomeBanner from "@/components/Banner/HomeBanner";
import Clients from "@/components/Home/Clients";
import OurServices from "@/components/Home/OurServices";
import Testimonials from "@/components/Home/Testimonials";
import TopDemands from "@/components/Home/TopDemands";
import WhoWeAre from "@/components/common/WhoWeAre";
import { BannerData } from "@/data/banner/banner.dummy";
import { clientData } from "@/data/client.dummy";
import Image from "next/image";
import { WhoWeAreDataHome } from "@/data/about/about.dummy";

export default function Home() {
  return (
    <>
    <HomeBanner data={BannerData}/>
    <WhoWeAre data={WhoWeAreDataHome} />
    <OurServices />
    <TopDemands />
    <Clients data={clientData}/>
    <Testimonials />
    
    </>
  );
}
