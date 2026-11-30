import { Icon } from '../components/Icon.jsx';
import { InstagramIcon } from '../components/InstagramIcon.jsx';
import { BRAND_MARK_WHITE, BRAND_NAME } from '../data/brand.js';
import {
  FOOTER_CONTACT,
  FOOTER_HOURS,
  FOOTER_INSTAGRAM,
  FOOTER_LEGAL,
  FOOTER_TAGLINE,
} from '../data/footer.js';
import { externalLinkProps } from '../lib/externalLinkProps.js';

const CURRENT_YEAR = new Date().getFullYear();

const CONTACT_ITEMS = [
  ...FOOTER_CONTACT.items,
  {
    id: 'instagram',
    href: FOOTER_INSTAGRAM.href,
    value: FOOTER_INSTAGRAM.handle,
    label: FOOTER_INSTAGRAM.label,
    isInstagram: true,
  },
];

export function SiteFooter() {
  return (
    <footer className="container-page pb-6">
      <div className="footer-c grid gap-10 sm:grid-cols-3 lg:gap-gutter">
        <div className="flex flex-col items-start gap-4">
          <img
            src={BRAND_MARK_WHITE}
            alt={BRAND_NAME}
            width={1433}
            height={376}
            className="brand-logo h-12 w-auto"
            loading="lazy"
          />
          <p className="max-w-xs font-display text-body-sm">{FOOTER_TAGLINE}</p>
        </div>

        <div>
          <h3 className="footer-heading-c">{FOOTER_CONTACT.title}</h3>
          <ul className="flex flex-col gap-3">
            {CONTACT_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-label={item.label}
                  className="flex items-center gap-2 font-display text-body-sm hover:text-sky"
                  {...externalLinkProps(item.href)}
                >
                  {item.isInstagram ? (
                    <InstagramIcon className="size-4 shrink-0" />
                  ) : (
                    <Icon name={item.icon} size="sm" />
                  )}
                  {item.value}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-heading-c">{FOOTER_HOURS.title}</h3>
          <ul className="flex flex-col gap-1">
            {FOOTER_HOURS.lines.map((line) => (
              <li key={line} className="font-display text-body-sm">
                {line}
              </li>
            ))}
          </ul>
        </div>

        <p className="border-t border-on-navy/20 pt-6 font-display text-body-sm sm:col-span-3">
          © {CURRENT_YEAR} {FOOTER_LEGAL}
        </p>
      </div>
    </footer>
  );
}
