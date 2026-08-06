import Link from "next/link";
import { ArrowRight } from "lucide-react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  accent
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="container page-hero__content">
        <span className="eyebrow eyebrow--dark">{eyebrow}</span>
        <h1>
          {title}
          {accent && <em>{accent}</em>}
        </h1>
        <p>{description}</p>
        <Link className="text-link text-link--light" href="/apply">
          申请合作
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
