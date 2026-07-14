import { ArrowRight } from "./Decorations";
import "./FeatureSplit.css";

export default function FeatureSplit({
  reverse = false,
  title,
  text,
  image,
  imageAlt,
  decorations,
  id,
}) {
  return (
    <section
      id={id}
      className={`feature-split section ${reverse ? "feature-split--reverse" : ""}`}
    >
      <div className="container feature-split__inner">
        <div className="feature-split__media">
          <div className="feature-split__media-glow" aria-hidden="true" />
          <img src={image} alt={imageAlt} className="feature-split__image" loading="lazy" />
          {decorations}
        </div>

        <div className="feature-split__text">
          <h2 className="feature-split__title">{title}</h2>
          <p className="feature-split__copy">{text}</p>
          <a href="#studio" className="eyebrow-link">
            Read more
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
