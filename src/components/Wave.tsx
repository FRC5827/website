type WaveProps = {
  className?: string;
};

/** The team's signature wavy section edge, carried over from the original site. */
export function Wave({ className = "" }: WaveProps) {
  return (
    <svg
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M0 70C200 110 340 20 540 26c200 6 280 70 460 62 180-8 280-48 440-40v62H0Z"
        fill="currentColor"
      />
    </svg>
  );
}
