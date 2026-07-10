import Link from "next/link";
import { BookOpen, CalendarDays, Calculator, Footprints, Leaf, LibraryBig } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Leaf },
  { href: "/daily-yearly", label: "Daily + yearly", icon: CalendarDays },
  { href: "/activities", label: "Activities", icon: LibraryBig },
  { href: "/calculator/gasoline-car", label: "Calculator", icon: Calculator },
  { href: "/footprint", label: "Footprint", icon: Footprints },
  { href: "/methodology", label: "Methodology", icon: BookOpen }
];

export function SiteHeader() {
  return (
    <header className="site-header flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <Link className="hand-title flex items-center gap-3 text-2xl font-black no-underline" href="/">
        <span
          aria-hidden="true"
          className="brand-mark grid h-11 w-11 place-items-center"
        >
          <Leaf size={24} strokeWidth={2.4} />
        </span>
        <span>Greenworld</span>
      </Link>
      <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              className="nav-pill inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold no-underline"
              href={item.href}
              key={item.href}
            >
              <Icon aria-hidden="true" size={16} strokeWidth={2.4} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
