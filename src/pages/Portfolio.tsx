import React from "react";

const PROJECTS = [
  {
    title: "Creative Workspace",
    tags: ["CREATIVE", "REACT"],
    img: "/images/creative_workspace.jpg",
    desc: "Interactive creative studio workspace environment.",
  },
  {
    title: "Developer Workstation",
    tags: ["REACT", "NODE.JS"],
    img: "/images/pink_setup_desk.jpg",
    desc: "High-performance multi-screen coding cockpit.",
  },
  {
    title: "Cyberpunk Game Project",
    tags: ["REACT", "UNREAL ENGINE"],
    img: "/images/cyberpunk_unreal.jpg",
    desc: "Real-time Unreal Engine integration and shaders.",
  },
  {
    title: "Pink Bunny Brand System",
    tags: ["LIVE CODE", "GIT REPOS"],
    img: "/images/LOGOPink_Bunny.svg",
    desc: "Design tokens and corporate styling architecture.",
  },
];

const Portfolio: React.FC = () => {
  return (
    <section className="flex w-full flex-col justify-center bg-transparent px-6 py-6 font-mono xl:h-full xl:overflow-hidden">
      <div className="flex w-full flex-col gap-5">
        <h2 className="m-0 text-center font-[BWrath,'JetBrains_Mono',monospace] text-2xl font-extrabold tracking-tight text-[#e4007c] md:text-3xl">
          Projects Portfolio
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PROJECTS.map((proj) => (
            <article
              key={proj.title}
              className="flex flex-col overflow-hidden rounded-xl border border-[#2a2a38] bg-[#16161f] transition hover:border-[#e4007c] hover:shadow-[0_0_20px_rgba(228,0,124,0.15)]"
            >
              <img
                src={proj.img}
                alt={proj.title}
                className={`h-40 w-full ${
                  proj.img.endsWith(".png") || proj.img.endsWith(".svg")
                    ? "bg-[#0a0a0f] object-contain p-3"
                    : "object-cover"
                }`}
              />
              <div className="flex flex-1 flex-col justify-between gap-3 p-4 text-left">
                <div>
                  <h3 className="m-0 mb-1.5 text-base font-bold text-[#e4007c]">
                    {proj.title}
                  </h3>
                  <p className="m-0 text-sm leading-snug text-[#e2e4ec]">
                    {proj.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[#e4007c] px-2 py-0.5 text-xs font-bold text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
