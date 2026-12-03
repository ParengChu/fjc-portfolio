
import { ArrowUpRight, MoveUpRight } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Think before building.",
    description:
      "Every meaningful project starts with understanding the problem, the people using it, and the purpose behind it.",
  },
  {
    number: "02",
    title: "Details make the difference.",
    description:
      "I value thoughtful decisions, clean execution, and the small details that make a digital experience feel complete.",
  },
  {
    number: "03",
    title: "Always keep improving.",
    description:
      "I see every project as an opportunity to learn, experiment, solve problems, and become better at what I do.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F6F4F0] px-6 py-24 text-[#151515] md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <div className="mb-16 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#F02D78]" />
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#777]">
            A little about me
          </p>
        </div>

        {/* Main Introduction */}
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24">

          <div>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-0.05em] sm:text-5xl md:text-7xl">
              Curious by nature.
              <br />
              <span className="text-[#F02D78]">
                Driven to create.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="mb-6 text-lg leading-8 text-[#444]">
              I'm someone who enjoys turning ideas into something
              people can actually use. What started as an interest
              in creating for the web has grown into a commitment
              to learning, experimenting, and building meaningful
              digital experiences.
            </p>

            <p className="text-base leading-8 text-[#777]">
              I enjoy the process as much as the outcome—from
              figuring out how something should work to refining
              the details that make the final product feel right.
              For me, every project is a chance to turn curiosity
              into something tangible.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-20 border-t border-black/10 md:my-28" />

        {/* Philosophy */}
        <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr] md:gap-20">

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#929292]">
              What guides my work
            </p>

            <h3 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              More than the
              <br />
              finished product.
            </h3>
          </div>

          <div className="divide-y divide-black/10">
            {principles.map((item) => (
              <div
                key={item.number}
                className="grid gap-4 py-7 sm:grid-cols-[60px_1fr] sm:gap-8"
              >
                <span className="text-xs font-bold tracking-widest text-[#F02D78]">
                  / {item.number}
                </span>

                <div>
                  <h4 className="mb-3 text-xl font-semibold tracking-tight md:text-2xl">
                    {item.title}
                  </h4>

                  <p className="max-w-xl text-sm leading-7 text-[#777] md:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Statement */}
        <div className="relative mt-20 overflow-hidden bg-[#151515] p-8 text-[#F6F4F0] md:mt-28 md:p-16">
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-8 h-48 w-48 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-3xl">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-[#F02D78]">
              A work in progress
            </p>

            <h3 className="text-3xl font-medium leading-tight tracking-tight md:text-5xl">
              I'm not just focused on what I can build today,
              <span className="text-[#929292]">
                {" "}but on what I can become capable of building tomorrow.
              </span>
            </h3>

            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 border-b border-[#F02D78] pb-2 text-sm font-semibold transition-colors hover:text-[#F02D78]"
            >
              Get in touch
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
