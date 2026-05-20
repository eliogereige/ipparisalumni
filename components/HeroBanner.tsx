import Image from "next/image";

type HeroBannerProps = {
  imageSrc: string;
  title: string;
  imageAlt?: string;
};

export function HeroBanner({ imageSrc, title, imageAlt = "" }: HeroBannerProps) {
  return (
    <section className="hero-banner" aria-label={title}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={1280}
        height={340}
        className="hero-banner__image"
        priority
      />
      <div className="hero-banner__overlay">
        <h1>{title}</h1>
      </div>
    </section>
  );
}
