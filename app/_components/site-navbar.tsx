import Link from "next/link";
import './navbar.css';

type NavLinkItem = {
  href: string;
  label: string;
};

type NavGroupItem = {
  groupLabel: string;
  links: NavLinkItem[];
};

const primaryLinks: Array<NavLinkItem | NavGroupItem> = [
  { href: "/", label: "Home" },
  { href: "/product", label: "Dashboard" },
  { href: "/product/payment", label: "Payments" },
  { href: "/product/merchant", label: "Merchants" },
  { href: "/product/upi", label: "UPI" },
  { href: "/blog", label: "Blog" },
  {
    groupLabel: "Auth",
    links: [
      { href: "/login", label: "Login" },
      { href: "/register", label: "Register" },
      { href: "/forgot-password", label: "Forgot Password" },
    ],
  },
];

const upcomingLinks = ["Workflows", "Agents", "Runs", "Observability"];

export default function SiteNavbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:px-10 lg:px-12">
        <Link
          href="/"
          className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300 transition hover:text-emerald-200"
        >
          Agentic Console
        </Link>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {primaryLinks.map((item) => {
            if ("groupLabel" in item) {
              return (
                <div key={item.groupLabel} className="flex items-center gap-2">
                  <span id="auth_group" className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                    {item.groupLabel}
                    <div id="group_links" className="absolute -bottom-1 h-px bg-slate-700">
                      {item.links.map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          className="whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-300/70 hover:text-emerald-200"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </span>
                </div>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                prefetch={item.href === "/product/merchant" ? false : undefined}
                className="whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-300/70 hover:text-emerald-200"
              >
                {item.label}
              </Link>
            );
          })}

          {upcomingLinks.map((name) => (
            <span
              key={name}
              className="whitespace-nowrap rounded-lg border border-dashed border-slate-700 bg-slate-900/40 px-3 py-1.5 text-xs font-medium text-slate-500"
              title="Coming soon"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </nav>
  );
}
