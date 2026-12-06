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
    img: "/images/LOGOPink Bunny.png",
    desc: "Design tokens and corporate styling architecture.",
  },
];

const Portfolio: React.FC = () => {
  return (
    <section className="flex flex-col justify-center bg-black px-6 py-6 xl:h-full xl:overflow-hidden">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5">
        <h2 className="m-0 text-center font-sans text-2xl font-extrabold tracking-tight text-[#ff69b4] md:text-3xl">
          Projects Portfolio
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PROJECTS.map((proj) => (
            <article
              key={proj.title}
              className="flex flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#121212] transition hover:border-[#ff69b4] hover:shadow-[0_0_20px_rgba(255,105,180,0.15)]"
            >
              <img
                src={proj.img}
                alt={proj.title}
                className={`h-40 w-full ${
                  proj.img.endsWith(".png")
                    ? "bg-[#0a0a0c] object-contain p-3"
                    : "object-cover"
                }`}
              />
              <div className="flex flex-1 flex-col justify-between gap-3 p-4 text-left">
                <div>
                  <h3 className="m-0 mb-1.5 text-base font-bold text-[#ff69b4]">
                    {proj.title}
                  </h3>
                  <p className="m-0 text-sm leading-snug text-[#cccccc]">
                    {proj.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[#ff69b4] px-2 py-0.5 text-xs font-bold text-black"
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
