import Link from "next/link";

// Links to the keyword-specific service pages (see app/services/*), listed
// here so every one of them gets an internal link from every page on the
// site via the footer, not just from the homepage or /services.
const SERVICE_LINKS = [
  { href: "/services/suit-alterations", label: "Suit Alterations" },
  { href: "/services/dress-alterations", label: "Dress Alterations" },
  { href: "/services/hemming", label: "Hemming" },
  { href: "/services/zipper-repair", label: "Zipper Repair" },
];

// Static site footer with business info and secondary navigation.
export default function Footer() {
  return (
    <footer className="border-t border-cream-200 bg-navy-800 text-cream-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-lg font-semibold text-cream-50">
              MS Alteration
            </p>
            <p className="mt-2 text-sm text-cream-200/80">
              Alterations and repairs, picked up and delivered to your door.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-cream-50">Services</p>
            <ul className="mt-2 space-y-1 text-sm text-cream-200/80">
              {SERVICE_LINKS.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="hover:text-cream-50">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-cream-50">Hours</p>
            <ul className="mt-2 space-y-1 text-sm text-cream-200/80">
              <li>Every day: 9:00 AM to 6:00 PM</li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-cream-50">Contact</p>
            <ul className="mt-2 space-y-1 text-sm text-cream-200/80">
              <li>
                <a href="tel:+12146041745" className="hover:text-cream-50">
                  (214) 604-1745
                </a>
              </li>
              <li>
                <a
                  href="mailto:hasib.skandary@gmail.com"
                  className="hover:text-cream-50"
                >
                  hasib.skandary@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-cream-50/10 pt-6 text-xs text-cream-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} MS Alteration. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/services" className="hover:text-cream-50">
              Pricing &amp; FAQ
            </Link>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-cream-200/50 sm:text-right">
          Built by{" "}
          <a
            href="https://www.kblwebsolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cream-50"
          >
            KBL Web Solutions
          </a>
        </p>
      </div>
    </footer>
  );
}
