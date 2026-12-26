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
  const [zoom, setZoom] = useState<Work | null>(null);

  useEffect(() => {
    if (!zoom) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [zoom]);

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
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${w.title}`}
                  style={{ cursor: "zoom-in" }}
                  onClick={() => setZoom(w)}
                  onKeyDown={(e) => e.key === "Enter" && setZoom(w)}
                >
                  <PortfolioImage src={w.image_url} alt={`${w.title} by RAW PIXEL`} />
                </div>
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

      {zoom?.image_url && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoom.title}
          onClick={() => setZoom(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,.92)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "56px 20px",
            cursor: "zoom-out",
          }}
        >
          <img
            src={zoom.image_url}
            alt={zoom.title}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "100%", maxHeight: "85vh", objectFit: "contain", cursor: "default" }}
          />
          <p style={{ position: "absolute", bottom: 8, color: "#fff", fontSize: 13 }}>
            {zoom.title}
          </p>
          <button
            type="button"
            aria-label="Close"
            style={{
              position: "absolute",
              top: 16,
              right: 20,
              background: "none",
              border: 0,
              color: "#fff",
              fontSize: 34,
              cursor: "pointer",
            }}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
