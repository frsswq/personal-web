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
  <div className="flex h-svh min-h-120 flex-col px-6 py-8 sm:px-12 sm:py-10 lg:px-20 lg:py-12">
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

    <main className="min-h-0 flex-1 py-8">
      <a aria-label="Open Almanak" className="block h-full" href={almanakUrl}>
        <img
          alt="Map of Indonesia's provinces. Darker red means a monthly minimum wage buys more rice."
          className="size-full object-contain"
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
