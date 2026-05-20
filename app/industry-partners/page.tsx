import type { Metadata } from "next";
import { BannerStrip } from "@/components/BannerStrip";
import { HeroBanner } from "@/components/HeroBanner";
import { assetPath } from "@/lib/asset-path";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industry Partners",
};

export default function IndustryPartnersPage() {
  return (
    <>
      <HeroBanner
        imageSrc={assetPath("/images/industry-partners-hero.jpg")}
        title="Industry Partners"
      />
      <BannerStrip>Coming soon</BannerStrip>
      <section className="content-section content-section--centered">
        <p>Your support would mean a great deal to us.</p>
        <p>
          If you would like to collaborate with us, sponsor our initiatives, or
          have any other inquiries, please contact us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>; we will get
          back to you promptly.
        </p>
        <p>
          You are also welcome to share <strong>job opportunities</strong> with
          us at the same address, and we will circulate them within our internal
          network.
        </p>
      </section>
    </>
  );
}
