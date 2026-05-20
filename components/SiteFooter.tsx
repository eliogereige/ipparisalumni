import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";
import { CONTACT_EMAIL, SOCIAL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__col">
          <p className="site-footer__org">IP Paris Graduate Alumni Association,</p>
          <p className="site-footer__address">
            Route de Saclay, 91120 Palaiseau, France
          </p>
        </div>
        <div className="site-footer__col site-footer__col--center">
          <p className="site-footer__social-label">Connect with us on:</p>
          <div className="site-footer__social">
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Image
                src={assetPath("/images/home-2.jpg")}
                alt="LinkedIn"
                width={48}
                height={48}
              />
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Image
                src={assetPath("/images/home-3.jpg")}
                alt="Facebook"
                width={48}
                height={48}
              />
            </a>
          </div>
        </div>
        <div className="site-footer__col site-footer__col--end">
          <Link href={`mailto:${CONTACT_EMAIL}`} className="site-footer__cta">
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}
