export default function MountainMark({ size = 30 }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 36L16 16L23 27L28 19L44 36H4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 16L18.5 20.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="34" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
