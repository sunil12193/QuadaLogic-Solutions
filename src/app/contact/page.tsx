import Hero from "@/components/Banner/Hero";
import ContactForm from "@/components/Contact/ContactForm";
import ContactInfo from "@/components/Contact/ContactInfo";
import WhyContact from "@/components/Contact/WhyContact";

import {
  contactInfoData,
  whyContactData,
} from "@/data/contact/contact.dummy";

import { heroContact, pageBannerData } from "@/data/banner/commonBanner.dummy";

export default function ContactPage() {
  return (
    <main>

      {/* Hero */}

      <Hero data={heroContact} />
      

      {/* Contact Section */}

      <section className="py-24">

        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-5">

          {/* Contact Form */}

          <div className="lg:col-span-3">

            <ContactForm />

          </div>

          {/* Contact Information */}

          <div className="lg:col-span-2">

            <ContactInfo
              data={contactInfoData}
            />

          </div>

        </div>

      </section>

      {/* Why Contact Us */}

      <WhyContact
        data={whyContactData}
      />

    </main>
  );
}