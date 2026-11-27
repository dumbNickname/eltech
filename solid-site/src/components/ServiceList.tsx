import { For } from "solid-js";
import Icon from "./Icon";
import NavLink from "./NavLink";
import styles from "./ServiceList.module.css";

export interface ServiceItem {
  icon: string;
  title: string;
  text: string;
  href?: string;
}

// A list of services. With `href` each item links to its page; on a service
// page itself the items are plain (no link back to the same page).
interface ServiceListProps {
  items: ServiceItem[];
  dark?: boolean;
  linked?: boolean;
  /** "grid" (cards, home page) or "rows" (two columns of rows, service pages). */
  variant?: "grid" | "rows";
  /** A call-to-action card after the items, e.g. to fill the last grid row. */
  cta?: { title: string; text: string; label: string; href: string };
}

export default function ServiceList(props: ServiceListProps) {
  return (
    <ul class={[styles.list, { [styles.dark]: !!props.dark, [styles.rows]: props.variant === "rows" }]}>
      <For each={props.items}>
        {(item) => (
          <li class={styles.item} data-reveal>
            <span class={styles.icon}>
              <Icon name={item.icon} />
            </span>
            <h3>
              {props.linked !== false && item.href ? (
                <NavLink href={item.href} class={styles.link}>
                  {item.title}
                </NavLink>
              ) : (
                item.title
              )}
            </h3>
            <p>{item.text}</p>
          </li>
        )}
      </For>
      {props.cta && (
        <li class={`${styles.item} ${styles.cta}`} data-reveal>
          <h3>{props.cta.title}</h3>
          <p>{props.cta.text}</p>
          <NavLink href={props.cta.href} class={`btn btn-signal ${styles.ctaBtn}`}>
            {props.cta.label}
            <Icon name="arrow" />
          </NavLink>
        </li>
      )}
    </ul>
  );
}
