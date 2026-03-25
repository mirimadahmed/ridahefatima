const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ridahefatima/",
    icon: (
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M6.94 7.5A1.94 1.94 0 1 1 7 3.62a1.94 1.94 0 0 1-.06 3.88ZM5.5 8.94h2.9V20h-2.9V8.94Zm7.56 0h2.78v1.5h.04c.38-.73 1.34-1.5 2.76-1.5 2.95 0 3.5 1.94 3.5 4.46V20h-2.9v-5.82c0-1.39-.03-3.17-1.93-3.17-1.93 0-2.22 1.5-2.22 3.07V20h-2.9V8.94Z" />
      </svg>
    )
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/+923305863582",
    icon: (
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2a10 10 0 0 0-8.73 14.87L2 22l5.27-1.25A10 10 0 1 0 12 2Zm0 18.18a8.13 8.13 0 0 1-4.14-1.13l-.3-.18-3.12.74.73-3.05-.2-.31A8.19 8.19 0 1 1 12 20.18Zm4.48-5.95c-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1-.37-1.9-1.2-.7-.62-1.18-1.4-1.32-1.64-.14-.24-.02-.37.1-.5.1-.1.24-.26.36-.38.12-.12.16-.2.24-.34.08-.14.04-.26-.02-.38-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.42-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.68 2.56 4.07 3.58.57.24 1.01.38 1.36.49.57.18 1.08.16 1.49.1.46-.07 1.41-.58 1.61-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
      </svg>
    )
  }
];

export const SocialLinks = () => {
  return (
    <div className="flex items-center gap-3">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${social.name}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-surface text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
};
