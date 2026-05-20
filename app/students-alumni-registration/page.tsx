import Image from "next/image";
import type { Metadata } from "next";
import { BannerStrip } from "@/components/BannerStrip";
import { HeroBanner } from "@/components/HeroBanner";
import { assetPath } from "@/lib/asset-path";
import { FORM_LINK_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Students & Alumni Registration",
};

export default function StudentsAlumniRegistrationPage() {
  return (
    <>
      <HeroBanner
        imageSrc={assetPath("/images/registration-hero-banner.jpg")}
        title="Students & Alumni"
      />

      <BannerStrip>Become a member today!</BannerStrip>

      <section className="content-section content-section--centered">
        <p>
          Joining our association is free for the 2025-2026 academic year.
        </p>
        <p>
          We invite you to complete the short sign-up form for students and
          alumni:
        </p>
        <p>
          <a href={FORM_LINK_URL} target="_blank" rel="noopener noreferrer">
            {FORM_LINK_URL}
          </a>
        </p>
        <div className="registration-qr">
          <Image
            src={assetPath("/images/registration-qr.jpg")}
            alt="QR code for sign-up form"
            width={280}
            height={280}
          />
        </div>
      </section>
    </>
  );
}
