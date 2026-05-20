import Image from "next/image";
import { BannerStrip } from "@/components/BannerStrip";
import { assetPath } from "@/lib/asset-path";

export default function HomePage() {
  return (
    <>
      <section className="hero-banner hero-banner--image-only" aria-label="Home">
        <Image
          src={assetPath("/images/homeHero.jpg")}
          alt=""
          width={1280}
          height={340}
          className="hero-banner__image"
          priority
        />
      </section>

      <BannerStrip>Welcome!</BannerStrip>
      <section className="content-section content-section--centered">
        <p>
          <strong>Dear IP Paris Graduate Alumni &amp; Students,</strong>
        </p>
        <p>
          You have taken the first step in becoming part of the IP Paris Alumni
          community.
        </p>
        <p>
          Our vision is to build an ecosystem where IP Paris students and alumni
          can connect and develop meaningful, mutually beneficial relationships.
          As we are in the early stages of establishing this non-profit alumni
          association, your support will be important in helping us develop and
          strengthen this community
        </p>
        <p>
          <strong>Help us help you !</strong>
        </p>
        <p>
          Thank you in advance, and we look forward to meeting you soon at one of
          our upcoming events.
        </p>
      </section>

      <BannerStrip>Our vision</BannerStrip>
      <section className="content-section">
        <p>
          The IP Paris Graduate Alumni Association, founded in 2024, was
          established to create a community for all IP Paris graduates,
          particularly those without direct affiliation to any member school,
          and to bring them together through shared initiatives and events. .
        </p>
        <p>
          Our ambition is to play a constructive role within the IP Paris
          ecosystem by fostering meaningful connections within its community and
          contributing to the Institute&apos;s global reputation and visibility.
        </p>
        <h3>Our main objectives are to:</h3>
        <ul>
          <li>
            Build and maintain bonds connections among students and alumni,
            particularly for those whose academic path does not provide direct
            affiliation with one of the member schools.
          </li>
          <li>
            Promote mutual support by facilitating personal and professional
            development and cooperation within the alumni network.
          </li>
          <li>
            Bring together the IP Paris alumni community in France and abroad,
            including through the development of international chapters and hubs
            that reflect the diversity of alumni profiles and paths.
          </li>
          <li>
            Develop and sustain strong ties with the alumni associations of IP
            Paris member schools.
          </li>
          <li>
            Represent all alumni of Institut Polytechnique de Paris and and
            undertake initiatives that support their rights and interests.
          </li>
          <li>
            Support the Institute in its missions related to education, research,
            and innovation, as well as in its outreach, societal engagement,
            fundraising, and communication efforts.
          </li>
        </ul>
      </section>
    </>
  );
}
