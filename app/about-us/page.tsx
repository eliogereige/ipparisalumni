import Image from "next/image";
import type { Metadata } from "next";
import { BannerStrip } from "@/components/BannerStrip";
import { HeroBanner } from "@/components/HeroBanner";
import { assetPath } from "@/lib/asset-path";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
};

const MEMBER_SCHOOL_ASSOCIATIONS = [
  {
    label: "Association des anciens élèves et diplômés de Polytechnique (AX)",
    href: "https://ax.polytechnique.org/fr/",
  },
  { label: "ENSTA Alumni", href: "https://www.ensta.org/" },
  { label: "Ponts Alumni", href: "https://www.ponts.org/fr/" },
  { label: "ENSAE Alumni IP Paris", href: "https://www.ensae.org/fr/" },
  {
    label: "Télécom Paris Alumni",
    href: "https://www.telecom-paris-alumni.fr/fr/",
  },
  {
    label: "Télécom SudParis Alumni",
    href: "https://www.tsp-alumni.org/fr/",
  },
] as const;

export default function AboutUsPage() {
  return (
    <>
      <HeroBanner imageSrc={assetPath("/images/about-us-hero.jpg")} title="About Us" />

      <BannerStrip>About the Association</BannerStrip>
      <section className="content-section content-section--centered">
        <p>
          As we are just getting started, our initial focus will be on relaying
          events and communications from the alumni associations of the member
          schools. We will then expand to our own activities, launch a newsletter,
          and establish local chapters that represent the diversity of our alumni
          community.
        </p>
        <p>
          If you would like to support our mission, please don&apos;t hesitate to
          reach out to us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>

      <section className="content-section">
        <h2 className="section-heading section-heading--centered">Governance</h2>
        <div className="governance-grid">
          <div className="governance-card">
            <Image
              src={assetPath("/images/about-us-15.jpg")}
              alt=""
              width={200}
              height={200}
            />
            <p>
              <a
                href="https://www.linkedin.com/in/nancy-ngoun-988a50131/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Nancy NGOUN
              </a>
            </p>
            <h3>President</h3>
            <p>
              <em>Master Energy 2020</em>
            </p>
            <p>
              <em>Product Manager</em>
            </p>
          </div>
          <div className="governance-card">
            <Image
              src={assetPath("/images/about-us-16.jpg")}
              alt=""
              width={200}
              height={200}
            />
            <p>
              <a
                href="https://www.linkedin.com/in/josephchakar/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Joseph CHAKAR
              </a>
            </p>
            <h3>Acting Vice President</h3>
            <p>
              <em>Master (Energy) 2021</em>
            </p>
            <p>
              <em>PhD (Physics) 2024</em>
            </p>
            <p>
              <em>Postdoc</em>
            </p>
          </div>
        </div>

        <h2 className="section-heading section-heading--centered">Notice</h2>
        <p>
          We operate independently and do not replace or unify the alumni
          associations of the member schools, which are listed below:
        </p>
        <ol className="notice-list">
          {MEMBER_SCHOOL_ASSOCIATIONS.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
        <p>
          We will coexist with these associations while developing a dedicated
          community for current and future IP Paris diploma holders.
        </p>
      </section>
    </>
  );
}
