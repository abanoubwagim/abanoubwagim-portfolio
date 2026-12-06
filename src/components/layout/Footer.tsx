import SocialLinks from '../shared/SocialLinks';
import type { SocialLink } from '../shared/SocialLinks';
import { site } from '../../data/site';

const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: site.urls.github },
  { label: 'LinkedIn', href: site.urls.linkedin },
];

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/30 bg-surface">
      <div className="max-w-container mx-auto px-gutter py-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Name */}
          <div className="flex flex-col items-center md:items-start">
            <span className="font-geist text-[15px] text-on-background">
              {site.name}
            </span>

            <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider mt-1">
              {site.role.toUpperCase()}
            </span>
          </div>

          {/* Copyright */}
          <p className="font-mono text-[12px] text-on-surface-variant text-center">
            © {new Date().getFullYear()} All rights reserved.
          </p>

          {/* Socials */}
          <SocialLinks links={SOCIAL_LINKS} />
        </div>

      </div>
    </footer>
  );
}
