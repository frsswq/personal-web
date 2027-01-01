const links = [
  { href: "https://github.com/frsswq", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/farissaifuddinwafiq",
    label: "LinkedIn",
  },
  { href: "mailto:farissaifuddin.work@gmail.com", label: "Email" },
];

const almanakUrl = "https://almanak.farissaifuddin.com/";
const currentYear = new Date().getFullYear();

export const App = () => (
  <div className="flex min-h-svh flex-col px-6 py-8 sm:px-12 sm:py-12 lg:px-20 lg:py-16">
    <header className="flex items-start justify-between gap-8">
      <h1 className="text-xl leading-snug font-normal tracking-tight sm:text-2xl sm:leading-snug">
        Faris Saifuddin Wafiq
        <span className="block">{currentYear}</span>
      </h1>
      <nav aria-label="Contact">
        <ul className="text-sm sm:text-base">
          {links.map(({ href, label }) => (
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

    <main className="flex flex-1 flex-col justify-center py-16">
      <a aria-label="Open Almanak" href={almanakUrl}>
        <img
          alt="Map of Indonesia's provinces. Darker red means a monthly minimum wage buys more rice."
          className="mx-auto h-auto w-full max-w-[calc(60svh*2177/800)]"
          height={800}
          src="/almanak-map.svg"
          width={2177}
        />
      </a>
    </main>

    <footer className="flex flex-col gap-6 text-sm sm:flex-row sm:items-end sm:justify-between sm:text-base">
      <div className="max-w-md">
        <h2>
          <a className="underline-offset-4 hover:underline" href={almanakUrl}>
            Almanak, 2026
          </a>
        </h2>
        <p className="text-muted-foreground mt-1 text-pretty">
          Plain questions about Indonesia, answered with official data. Here:
          how much rice does a monthly minimum wage buy?
        </p>
      </div>
      <p className="text-muted-foreground text-xs">
        Map outlines ©{" "}
        <a
          className="hover:text-foreground"
          href="https://www.openstreetmap.org/copyright"
        >
          OpenStreetMap contributors
        </a>
      </p>
    </footer>
  </div>
);
