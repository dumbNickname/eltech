import logo from "~/data/logo.json";

interface LogoProps {
  class?: string;
  /** The hump version of the E for sizes under 32 px tall. */
  small?: boolean;
}

// Inline wordmark: the ink parts take `currentColor`, the wave is always signal orange.
export default function Logo(props: LogoProps) {
  const art = () => (props.small ? logo.small : logo);
  return (
    <svg class={props.class} viewBox={art().viewBox} role="img" aria-label="ElTech">
      <path fill="#FF4B1F" d={art().wave} />
      <path fill="currentColor" d={art().ink} />
    </svg>
  );
}
