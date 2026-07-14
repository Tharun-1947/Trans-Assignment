import { Squiggle, ArrowRight } from "./Decorations";
import "./OfferSection.css";

const OFFERS = [
  {
    label: "Office of multiple interest content",
    title: "Colaborative & partnership",
  },
  {
    label: "The hanger US Air force digital experimental",
    title: "We talk about our weight",
  },
  {
    label: "Delta faucet content, social, digital",
    title: "Piloting digital confidence",
    icon: true,
  },
];

export default function OfferSection() {
  return (
    <section className="offer section" id="services">
      <Squiggle className="offer__squiggle" color="#EE6A53" />

      <div className="container">
        <h2 className="offer__title">
          What we <span className="highlight highlight--green">can</span>
          <br />
          <span className="underline">offer</span> you!
        </h2>

        <ul className="offer__list">
          {OFFERS.map((offer) => (
            <li key={offer.title} className="offer__row">
              <p className="offer__label">{offer.label}</p>
              <h3 className="offer__row-title">
                {offer.title}
                {offer.icon && (
                  <span className="offer__icon" aria-hidden="true">
                    🐝
                  </span>
                )}
              </h3>
              <a href="#contact" className="offer__arrow" aria-label={`Learn more about ${offer.title}`}>
                <ArrowRight />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
