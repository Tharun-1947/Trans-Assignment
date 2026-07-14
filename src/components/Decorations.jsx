// Small, reusable decorative SVG pieces used across sections to echo the
// hand-drawn / collage feel of the design (squiggles, triangles, blobs, icons).

export function Squiggle({ className = "", color = "#EE6A53" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 8C34 8 34 40 64 40C94 40 94 8 124 8C154 8 154 76 184 76C200 76 210 60 216 48"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Triangle({ className = "", color = "#EE6A53", rotate = 0 }) {
  return (
    <svg
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
      viewBox="0 0 100 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M50 4L96 86H4L50 4Z" fill={color} />
    </svg>
  );
}

export function Blob({ className = "", color = "#7C5CFF" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M83 22C93 36 96 56 86 71C76 86 52 94 33 88C14 82 0 61 3 42C6 23 26 6 47 4C68 2 73 8 83 22Z"
        fill={color}
      />
    </svg>
  );
}

export function ArrowRight({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 30 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1 7H28M28 7L22 1M28 7L22 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QuoteMark({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 22C0 9 9 1 21 0L23 6C15 8 11 12 11 18H21V36H0V22ZM27 22C27 9 36 1 48 0L50 6C42 8 38 12 38 18H48V36H27V22Z"
        fill="#17181A"
      />
    </svg>
  );
}
