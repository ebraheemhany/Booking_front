import { FaFacebook, FaInstagram, FaTiktok, FaXTwitter } from "react-icons/fa6";
import { SITE } from "@/lib/site";

const links = [
  { label: "Facebook", href: SITE.social.facebook, icon: FaFacebook },
  { label: "Instagram", href: SITE.social.instagram, icon: FaInstagram },
  { label: "TikTok", href: SITE.social.tiktok, icon: FaTiktok },
  { label: "X", href: SITE.social.x, icon: FaXTwitter },
];

const iconClass =
  "flex h-10 w-10 items-center justify-center rounded-lg border border-current/15";

export function SocialLinks() {
  return (
    <div className="flex items-center gap-2">
      {links.map(({ label, href, icon: Icon }) =>
        href ? (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`${iconClass} transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground`}
          >
            <Icon className="h-4 w-4" />
          </a>
        ) : (
          // شكل بس لحد ما لينك الصفحة يتحط في lib/site.ts
          <span key={label} aria-hidden="true" className={iconClass}>
            <Icon className="h-4 w-4" />
          </span>
        ),
      )}
    </div>
  );
}
