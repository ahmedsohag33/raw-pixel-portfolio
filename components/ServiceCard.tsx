"use client";

export default function ServiceCard({
  title,
  className,
  children,
}: {
  title: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={className}
      style={{ cursor: "pointer" }}
      onClick={() => {
        window.dispatchEvent(new CustomEvent("pick-service", { detail: title }));
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {children}
    </article>
  );
}
