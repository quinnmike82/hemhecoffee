import Link from "next/link";
import { siteConfig } from "@/site.config";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-sand-50">
      <Container>
        <div className="grid gap-8 py-10 md:grid-cols-3">
          <div className="space-y-2">
            <p className="text-lg font-semibold text-stone-900">{siteConfig.brandName}</p>
            <p className="text-sm text-stone-600">{siteConfig.shortDescription}</p>
          </div>
          <div className="space-y-2 text-sm text-stone-700">
            <p className="font-semibold text-stone-900">Liên hệ</p>
            <p>{siteConfig.address}</p>
            <p>{siteConfig.openingHours}</p>
            <a className="hover:text-stone-900" href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
              {siteConfig.phone}
            </a>
          </div>
          <div className="space-y-2 text-sm text-stone-700">
            <p className="font-semibold text-stone-900">Social</p>
            <Link className="block hover:text-stone-900" href={siteConfig.socialLinks.facebook} target="_blank" rel="noreferrer">
              Facebook
            </Link>
            <Link className="block hover:text-stone-900" href={siteConfig.socialLinks.instagram} target="_blank" rel="noreferrer">
              Instagram
            </Link>
            <Link className="block hover:text-stone-900" href={siteConfig.socialLinks.maps} target="_blank" rel="noreferrer">
              Google Maps
            </Link>
          </div>
        </div>
        <div className="border-t border-stone-200 py-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
