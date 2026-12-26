"use client";

import { useEffect, useState } from "react";
import PortfolioImage from "@/components/PortfolioImage";
import { buildCategories, categoryKey } from "@/lib/categories";

export type Work = {
  id: string;
  title: string;
  category: string | null;
  image_url: string | null;
};

export default function WorkGallery({
  works,
  services,
}: {
  works: Work[];
  services: string[];
}) {
  const [active, setActive] = useState("logo");
  const categories = buildCategories([
    ...services,
    ...works.map((w) => w.category || ""),
  ]);
  const visible = works.filter((w) => categoryKey(w.category) === active);

  useEffect(() => {
    const pick = (e: Event) =>
      setActive(categoryKey((e as CustomEvent<string>).detail));
    window.addEventListener("pick-service", pick);
    return () => window.removeEventListener("pick-service", pick);
  }, []);

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 32 }}>
        {categories.map((c) => (
          <button
            type="button"
            key={c.key}
            aria-pressed={active === c.key}
            className={`button ${active === c.key ? "button-yellow" : "button-outline"}`}
            onClick={() => setActive(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="work-grid">
          {visible.map((w) => (
            <article className="work-card" key={w.id}>
              {w.image_url && (
                <PortfolioImage src={w.image_url} alt={`${w.title} by RAW PIXEL`} />
              )}
              <div>
                <h3>{w.title}</h3>
                <p>{categories.find((c) => c.key === active)?.label}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="work-empty">
          <span className="empty-mark">RP</span>
          <p>Your next favourite project could be here.</p>
          <small>
            Portfolio projects will appear here when added from the admin dashboard.
          </small>
        </div>
      )}
    </>
  );
}
