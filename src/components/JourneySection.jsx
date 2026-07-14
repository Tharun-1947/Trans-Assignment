import FeatureSplit from "./FeatureSplit";
import { Triangle } from "./Decorations";
import "./JourneySection.css";

const MEETING_IMG =
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop";
const WORKING_IMG =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop";

export default function JourneySection() {
  return (
    <div className="journey">
      <svg
        className="journey__connector"
        viewBox="0 0 1200 520"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M780 180C920 220 900 320 760 340C500 380 260 300 160 380C90 436 90 470 140 500"
          stroke="#EE6A53"
          strokeWidth="2"
        />
      </svg>

      <FeatureSplit
        id="studio"
        title={
          <>
            <span className="underline">Tomorrow</span> should
            <br />
            be better than <span className="highlight highlight--green">today</span>
          </>
        }
        text="We are a team of strategists, designers communicators, researchers. Together, we belive that progress only happens when you refuse to play things safe."
        image={MEETING_IMG}
        imageAlt="Two colleagues shaking hands during a business meeting"
        decorations={
          <Triangle className="journey__triangle journey__triangle--1" color="#EE6A53" rotate={12} />
        }
      />

      <FeatureSplit
        reverse
        title={
          <>
            <span className="underline">See</span> how we can
            <br />
            help you <span className="underline">progress</span>
          </>
        }
        text="We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research."
        image={WORKING_IMG}
        imageAlt="Two colleagues collaborating over a laptop and notes"
        decorations={
          <>
            <Triangle className="journey__triangle journey__triangle--2" color="#EE6A53" rotate={-10} />
            <Triangle className="journey__triangle journey__triangle--3" color="#EE6A53" rotate={40} />
          </>
        }
      />
    </div>
  );
}
