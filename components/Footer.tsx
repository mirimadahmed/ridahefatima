import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";

export const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 bg-canvas">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 md:grid-cols-3 md:px-8 lg:px-10">
        <div className="space-y-4">
          <h2 className="text-sm uppercase tracking-[0.2em] text-zinc-400">Main</h2>
          <ul className="space-y-2 text-zinc-300">
            <li>
              <Link href="/" className="hover:text-accent">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent">
                About
              </Link>
            </li>
            <li>
              <Link href="/work" className="hover:text-accent">
                Projects
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4 text-zinc-300">
          <h2 className="text-sm uppercase tracking-[0.2em] text-zinc-400">How to Reach</h2>
          <p>
            <a className="hover:text-accent" href="mailto:theridahmir@gmail.com">
              theridahmir@gmail.com
            </a>
          </p>
          <p>
            <a className="hover:text-accent" href="tel:+923305863582">
              +92-3305863582
            </a>
          </p>
          <p>Islamabad, Pakistan</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm uppercase tracking-[0.2em] text-zinc-400">Social Media</h2>
          <SocialLinks />
        </div>
      </div>
      <div className="border-t border-zinc-800 px-5 py-4 text-center text-sm text-zinc-400">
        © 2024 All Rights Reserved to Ridah e Fatima
      </div>
    </footer>
  );
};
