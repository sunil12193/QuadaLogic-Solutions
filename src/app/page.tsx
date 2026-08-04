import Banner from "@/components/Banner/Banner";
import Clients from "@/components/Home/Clients";
import OurServices from "@/components/Home/OurServices";
import Testimonials from "@/components/Home/Testimonials";
import TopDemands from "@/components/Home/TopDemands";
import WhoWeAre from "@/components/Home/WhoWeAre";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <Banner />
    <WhoWeAre />
    <OurServices />
    <TopDemands />
    <Clients />
    <Testimonials />
    
    </>
  );
}
