import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/work" }
];

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8 lg:px-10">
        <Link
          href="/"
          aria-label="Go to home page"
          className="text-base font-semibold tracking-wide text-text md:text-lg"
        >
          Ridah E Fatima
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-2 sm:gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-zinc-300 transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};
