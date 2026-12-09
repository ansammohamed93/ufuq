const PATHS = {
  sale: "M4 9.5 12 4l8 5.5V20H4V9.5Z M9 20v-6h6v6",
  key: "M14.5 4a5.5 5.5 0 1 0-4.9 8L4 17.6V20h3v-2h2v-2h2l1.4-1.4A5.5 5.5 0 0 0 14.5 4Z M16 8.2h.01",
  building: "M5 20V6l6-3v17 M11 20V9l8 3v8 M3 20h18 M14.5 14h.01M14.5 17h.01M7.8 9h.01M7.8 12h.01M7.8 15h.01",
  chart: "M4 19h16 M7 19v-6 M12 19V8 M17 19v-9",
  check: "M4.5 12.5 9 17l10-10",
  doc: "M7 3h7l4 4v14H7V3Z M14 3v4h4 M10 12h6M10 16h6",
  shield: "M12 3 5 6v5c0 4.4 3 8 7 10 4-2 7-5.6 7-10V6l-7-3Z M9 12l2 2 4-4",
  arrow: "M5 12h13 M12 5.5 18.5 12 12 18.5",
  bed: "M3 18v-6h13a4 4 0 0 1 4 4v2 M3 12V7 M3 18h18 M7.5 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  bath: "M4 11h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Z M6 11V6.5A2.5 2.5 0 0 1 10.5 5 M7 18l-1 2 M17 18l1 2",
  area: "M4 4h6 M4 4v6 M20 20h-6 M20 20v-6 M4 4l7 7 M20 20l-7-7",
};

export default function Icon({ name, size = 20, stroke = 1.6, className = "" }) {
  const d = PATHS[name] || PATHS.check;
  return (
    <svg
      className={"icon " + className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
