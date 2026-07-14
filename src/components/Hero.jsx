import { Blob } from "./Decorations";
import AvatarCluster from "./AvatarCluster";
import { heroAvatars } from "../data/avatars";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero__squiggle" aria-hidden="true">
        <svg viewBox="0 0 60 260" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M50 4C10 24 10 50 40 66C70 82 70 108 40 124C10 140 10 166 40 182C70 198 70 224 40 240"
            stroke="#EE6A53"
            strokeWidth="2"
          />
          <path
            d="M40 4C0 24 0 50 30 66C60 82 60 108 30 124C0 140 0 166 30 182C60 198 60 224 30 240"
            stroke="#17181A"
            strokeWidth="2"
          />
        </svg>
      </div>

      <Blob className="hero__blob" color="#7C5CFF" />

      <div className="container hero__content">
        <h1 className="hero__title">
          The <span className="underline">thinkers</span> and doers were{" "}
          <span className="highlight highlight--pink">changing</span> the{" "}
          <span className="highlight highlight--green">status</span> Quo with
        </h1>

        <p className="hero__subtitle">
          We are a team of strategists, designers communicators, researchers. Together,
          we believe that progress only happens when you refuse to play things safe.
        </p>

        <div className="hero__avatars">
          <AvatarCluster avatars={heroAvatars} variant="hero" />
        </div>
      </div>
    </section>
  );
}
