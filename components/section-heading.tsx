type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverted?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  inverted = false
}: SectionHeadingProps) {
  return (
    <div
      className={[
        "section-heading",
        align === "center" ? "section-heading--center" : "",
        inverted ? "section-heading--inverted" : ""
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
