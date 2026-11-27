import { For } from "solid-js";
import page from "~/styles/page.module.css";
import Icon from "./Icon";
import NavLink from "./NavLink";

export interface CheckItem {
  title: string;
  text?: string;
}

export default function Checklist(props: { items: CheckItem[] }) {
  return (
    <ul class={page.checklist}>
      <For each={props.items}>
        {(item) => (
          <li>
            <Icon name="check" />
            <div>
              <strong>{item.title}</strong>
              {item.text && <span>{item.text}</span>}
            </div>
          </li>
        )}
      </For>
    </ul>
  );
}

/** Links to related pages, shown at the end of an inner page. */
export function RelatedLinks(props: { items: { label: string; href: string }[] }) {
  return (
    <ul class={page.links}>
      <For each={props.items}>
        {(item) => (
          <li>
            <NavLink href={item.href}>
              {item.label}
              <Icon name="arrow" />
            </NavLink>
          </li>
        )}
      </For>
    </ul>
  );
}
