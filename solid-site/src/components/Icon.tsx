import type { JSX } from "@solidjs/web";

// 24 px line icons, 2 px stroke, square-ish ends to match the logo. The `wave`
// detail (a small sine) is the brand's one accent and takes the signal colour.
const paths: Record<string, () => JSX.Element> = {
  phone: () => <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  mail: () => (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  pin: () => (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: () => (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  arrow: () => <path d="M4 12h15m-6-6 6 6-6 6" />,
  check: () => <path d="m5 12.5 4.5 4.5L19 7.5" />,
  house: () => <path d="M3 11 12 4l9 7M5.5 9.5V20h13V9.5M10 20v-5h4v5" />,
  building: () => <path d="M4 21V5l8-2v18M12 8h8v13M2 21h20M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2" />,
  plug: () => <path d="M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0zm6 9v4" />,
  board: () => (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <path d="M3 9h18M7 13v4m4-4v4m4-4v4M7 6h3" />
    </>
  ),
  gauge: () => (
    <>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="m12 17 4-6M3 20h18" />
    </>
  ),
  bulb: () => <path d="M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />,
  heat: () => <path d="M4 20h16M7 4c-1.5 2 1.5 3.5 0 5.5S6 13 7 15m5-11c-1.5 2 1.5 3.5 0 5.5S11 13 12 15m5-11c-1.5 2 1.5 3.5 0 5.5S16 13 17 15" />,
  refresh: () => <path d="M20 11a8 8 0 0 0-14.5-4.5L4 8m0-5v5h5M4 13a8 8 0 0 0 14.5 4.5L20 16m0 5v-5h-5" />,
  shield: () => <path d="M12 3 5 6v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10V6zm-3 9 2 2 4-4" />,
  camera: () => (
    <>
      <path d="M3 7h12l3 3-3 3H3zM6 13v4H3m0-3v6" />
      <path d="m18 10 3-2v6l-3-2" />
    </>
  ),
  intercom: () => (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2" />
      <circle cx="12" cy="8" r="2.5" />
      <path d="M9.5 14h5m-5 3h5" />
    </>
  ),
  network: () => (
    <>
      <rect x="9" y="3" width="6" height="5" rx="1" />
      <rect x="2.5" y="16" width="6" height="5" rx="1" />
      <rect x="15.5" y="16" width="6" height="5" rx="1" />
      <path d="M12 8v4M5.5 16v-4h13v4" />
    </>
  ),
  smart: () => (
    <>
      <path d="M3 11 12 4l9 7M5.5 9.5V20h13V9.5" />
      <path d="M9.5 14.5a3.5 3.5 0 0 1 5 0M8 12.5a6 6 0 0 1 8 0" />
      <circle cx="12" cy="17" r="0.6" />
    </>
  ),
  appliance: () => (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M4 8h16" />
      <circle cx="8" cy="5.5" r="0.6" />
      <circle cx="12" cy="14.5" r="3.5" />
    </>
  ),
  cable: () => <path d="M3 12h6m6 0h6M9 9h6v6H9z" />,
  doc: () => <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6m-6 4h6" />,
  calendar: () => (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="1.5" />
      <path d="M3.5 10h17M8 3v4m8-4v4" />
    </>
  ),
  person: () => (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  bolt: () => <path d="M13 2 5 13.5h6L10 22l9-12h-6z" />,
};

interface IconProps {
  name: keyof typeof paths | string;
  class?: string;
  size?: number;
}

export default function Icon(props: IconProps) {
  return (
    <svg
      class={props.class}
      width={props.size ?? 24}
      height={props.size ?? 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="square"
      stroke-linejoin="round"
      aria-hidden="true"
     
    >
      {paths[props.name]?.()}
    </svg>
  );
}
