import Hero from "@/components/Banner/Hero";
import ServicesGrid from "@/components/Service/ServicesGrid";

import { heroService, pageBannerData } from "@/data/banner/commonBanner.dummy";
import { servicesData } from "@/data/service/service.dummy";

export default function ServicesPage() {
  return (
    <main>

      <Hero data={heroService} />

      <ServicesGrid
        data={servicesData}
      />

    </main>
  );
}