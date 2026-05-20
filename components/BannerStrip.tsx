import { ReactNode } from "react";

type BannerStripProps = {
  children: ReactNode;
  as?: "h1" | "h2";
};

export function BannerStrip({ children, as = "h2" }: BannerStripProps) {
  const Tag = as;
  return (
    <section className="banner-strip">
      <div className="content-section content-section--wide">
        <Tag>{children}</Tag>
      </div>
    </section>
  );
}
