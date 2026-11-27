import logo from "~/data/logo.json";

// Inline mark + wordmark (scripts/generate-logo.mjs): the frame and "Tech" take
// `currentColor`, the bolt and "EL" are always the logo orange.
export default function Logo(props: { class?: string }) {
  return (
    <svg class={props.class} viewBox={logo.viewBox} role="img" aria-label="ElTech">
      <path fill="currentColor" d={logo.ink} />
      <path fill={logo.color} d={logo.signal} />
    </svg>
  );
}
