import React from "react";
import { Badge, Card, Image } from "@pinkbunny/design-system";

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
    <section className="flex w-full flex-col justify-center bg-transparent px-6 py-6 font-sans xl:h-full xl:overflow-hidden">
      <div className="flex w-full flex-col gap-5">
        <h2 className="m-0 text-center font-title text-2xl font-extrabold tracking-tight text-[var(--color-primary)] md:text-3xl">
          Projects Portfolio
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PROJECTS.map((proj) => {
            const isVector =
              proj.img.endsWith(".png") || proj.img.endsWith(".svg");
            return (
              <Card
                key={proj.title}
                variant="interactive"
                header={
                  <Image
                    src={proj.img}
                    alt={proj.title}
                    aspectRatio="16/9"
                    fit={isVector ? "contain" : "cover"}
                    rounded="md"
                    bordered={false}
                    className={isVector ? "bg-[var(--color-bg)] p-3" : ""}
                  />
                }
                footer={
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag) => (
                      <Badge key={tag} variant="pink" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                }
                className="text-left"
              >
                <h3 className="m-0 mb-1.5 text-base font-bold text-[var(--color-primary)]">
                  {proj.title}
                </h3>
                <p className="m-0 text-sm leading-snug text-[var(--color-text-secondary)]">
                  {proj.desc}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
