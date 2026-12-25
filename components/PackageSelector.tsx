
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

type PackageItem = {
  id: string;
  title: string;
  description: string;
  price?: string;
  delivery?: string;
};

export default function PackageSelector({
  offers,
}: {
  offers: PackageItem[];
}) {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  return (
    <div className="package-grid">
      {offers.map((p, i) => (
        <article
          className={`package-card ${
            selectedPackage === p.id ? "selected" : ""
          }`}
          key={p.id}
        >
          {p.title?.trim().toLowerCase() === "standard" && (
            <span className="popular-label">POPULAR CHOICE</span>
          )}

          <p className="eyebrow">
            0{i + 1} / {p.title.toUpperCase()}
          </p>

          <h3>{p.title}</h3>

          <div className="package-price">
            {p.price || "Let's discuss"}
          </div>

          <p>{p.description}</p>

          <div className="package-meta">
            Delivery: {p.delivery || "As agreed"}
          </div>

          <a
            className={`button ${
              selectedPackage === p.id
                ? "button-yellow"
                : "button-outline"
            }`}
            href="#contact"
            onClick={() => setSelectedPackage(p.id)}
          >
            Choose package <ArrowUpRight size={15} />
          </a>
        </article>
      ))}
    </div>
  );
}
