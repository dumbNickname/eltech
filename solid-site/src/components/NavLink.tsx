import type { JSX } from "@solidjs/web";
import { useLocation } from "@solidjs/router";
import { basePath } from "~/utils/base";
import { withTrailingSlash } from "~/utils/url";

interface NavLinkProps extends JSX.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

export default function NavLink(props: NavLinkProps) {
  const location = useLocation();
  const isExternal = () => /^(https?:|mailto:|tel:|#)/.test(props.href);
  const resolvedHref = () => (isExternal() ? props.href : basePath + withTrailingSlash(props.href));
  const isCurrent = () => {
    if (isExternal()) return false;
    const here = trim(location.pathname.startsWith(basePath) ? location.pathname.slice(basePath.length) || "/" : location.pathname);
    return here === trim(props.href);
  };

  return (
    <a {...props} href={resolvedHref()} aria-current={isCurrent() ? "page" : undefined}>
      {props.children}
    </a>
  );
}
