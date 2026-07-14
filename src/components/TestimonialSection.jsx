import AvatarCluster from "./AvatarCluster";
import { QuoteMark } from "./Decorations";
import { testimonialAvatars } from "../data/avatars";
import "./TestimonialSection.css";

export default function TestimonialSection() {
  return (
    <section className="testimonial section">
      <div className="container">
        <h2 className="testimonial__title">
          <span className="highlight highlight--green">What</span> our customer
          <br />
          says <span className="underline">About Us</span>
        </h2>

        <div className="testimonial__stage">
          <AvatarCluster avatars={testimonialAvatars} variant="testimonial" />

          <blockquote className="testimonial__card">
            <QuoteMark className="testimonial__quote testimonial__quote--open" />
            <p>
              Elementum delivered the site within the timeline as they requested. In the
              end, the client found a 50% increase in traffic within days since its
              launch. They also had an impressive ability to use technologies that the
              company hadn&apos;t used, which have also proved to be easy to use and
              reliable.
            </p>
            <QuoteMark className="testimonial__quote testimonial__quote--close" />
          </blockquote>
        </div>
      </div>
    </section>
  );
}
