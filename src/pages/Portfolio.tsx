import React, { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Carousel,
  Modal,
  useOptionalI18n,
  type CarouselItem,
} from "@pinkbunny/design-system";
import { SITE_TRANSLATIONS } from "../i18n/siteTranslations";

const PROJECT_META: Record<string, { imageUrl: string; tags: string[] }> = {
  "creative-workspace": {
    imageUrl: "/images/creative_workspace.jpg",
    tags: ["CREATIVE", "REACT"],
  },
  "developer-workstation": {
    imageUrl: "/images/pink_setup_desk.jpg",
    tags: ["REACT", "NODE.JS"],
  },
  "cyberpunk-game": {
    imageUrl: "/images/cyberpunk_unreal.jpg",
    tags: ["REACT", "UNREAL ENGINE"],
  },
  "brand-system": {
    imageUrl: "/images/LOGOPink_Bunny.svg",
    tags: ["LIVE CODE", "GIT REPOS"],
  },
};

const Portfolio: React.FC = () => {
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].portfolio;
  const [selectedItem, setSelectedItem] = useState<CarouselItem | null>(null);

  const carouselItems = useMemo<CarouselItem[]>(
    () =>
      t.projects.map((proj) => {
        const meta = PROJECT_META[proj.id];
        return {
          id: proj.id,
          title: proj.title,
          subtitle: proj.subtitle,
          summary: proj.summary,
          imageUrl: meta?.imageUrl,
          tags: meta?.tags ?? [],
        };
      }),
    [t.projects],
  );

  return (
    <section className="flex w-full flex-1 flex-col justify-center bg-transparent px-6 py-8 font-sans">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <h2 className="m-0 text-center font-title text-2xl font-extrabold tracking-tight text-[var(--color-primary)] md:text-3xl">
          {t.heading}
        </h2>

        <Carousel
          variant="hero"
          elements={carouselItems}
          actionLabel={t.actionLabel}
          ariaLabel={t.ariaLabel}
          onSelectElement={setSelectedItem}
        />
      </div>

      <Modal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title ?? ""}
        description={selectedItem?.subtitle}
        size="md"
        footer={
          <div className="flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedItem(null)}
            >
              {t.closeLabel}
            </Button>
          </div>
        }
      >
        {selectedItem && (
          <div className="flex flex-col gap-4">
            <p className="m-0 text-sm text-[var(--color-text-secondary)]">
              {selectedItem.summary}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedItem.tags.map((tag) => (
                <Badge key={tag} variant="pink" size="sm">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default Portfolio;
