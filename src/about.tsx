import { PageHeader } from "@/page-header";

export const About = () => (
  <div className="flex min-h-svh flex-col px-6 py-8 sm:px-12 sm:py-10 lg:px-20 lg:py-12">
    <PageHeader page="about" />

    <main className="max-w-2xl pt-12">
      <p className="text-xl leading-snug tracking-tight text-pretty sm:text-2xl sm:leading-snug">
        I build data pipelines, internal tools, and web apps in Jakarta. I made
        Almanak so anyone can ask plain questions about Indonesia and get
        answers from official data.
      </p>

      <section
        aria-labelledby="work"
        className="mt-12 grid gap-x-8 gap-y-1 text-sm sm:grid-cols-[11rem_1fr] sm:text-base"
      >
        <p className="text-muted-foreground tabular-nums">Nov 2025 - Present</p>
        <div>
          <h2 id="work">
            <a
              className="underline-offset-4 hover:underline"
              href="https://www.srwasia.com"
            >
              SRW&Co.
            </a>
          </h2>
          <p>People Technology Analyst</p>
          <p className="text-muted-foreground mt-1 text-pretty">
            I build data pipelines and tools that replace manual work for
            consulting teams. They cover workforce planning, job descriptions,
            questionnaires, flowcharts that open in Visio, and booking and
            invoice automation.
          </p>
        </div>
      </section>
    </main>
  </div>
);
