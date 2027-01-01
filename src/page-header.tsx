const contactLinks = [
  { href: "https://github.com/frsswq", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/farissaifuddinwafiq",
    label: "LinkedIn",
  },
  { href: "mailto:farissaifuddin.work@gmail.com", label: "Email" },
];

const currentYear = new Date().getFullYear();

export const PageHeader = ({ page }: { page: "about" | "home" }) => (
  <header className="flex items-start justify-between gap-8">
    <h1 className="text-xl leading-snug font-normal tracking-tight sm:text-2xl sm:leading-snug">
      <a href="/">Faris Saifuddin Wafiq</a>
      <span className="block">{currentYear}</span>
    </h1>
    <nav aria-label="Main">
      <ul className="text-sm sm:text-base">
        <li>
          <a
            aria-current={page === "about" ? "page" : undefined}
            className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground block py-0.5"
            href="/about"
          >
            About
          </a>
        </li>
        {contactLinks.map(({ href, label }) => (
          <li key={label}>
            <a
              className="text-muted-foreground hover:text-foreground block py-0.5"
              href={href}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);
