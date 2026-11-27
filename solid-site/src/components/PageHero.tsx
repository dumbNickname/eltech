import type { JSX } from "@solidjs/web";
import { For, Show } from "solid-js";
import site from "~/data/site.json";
import Icon from "./Icon";
import NavLink from "./NavLink";
import WaveEdge from "./WaveEdge";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  title: JSX.Element;
  lead: JSX.Element;
  breadcrumbs: { name: string; href?: string }[];
  /** Short facts shown as a row under the lead. */
  facts?: string[];
  /** Right column (a photo or a drawing). */
  aside?: JSX.Element;
  /** Second button next to "Zadzwoń". */
  secondary?: { label: string; href: string };
  /** Colour of the section that follows (for the wave edge). */
  next?: string;
}

export default function PageHero(props: PageHeroProps) {
  return (
    <>
      <section class={`${styles.hero} on-dark`}>
        <div class={["container", styles.grid, { [styles.withAside]: !!props.aside }]}>
          <div class={styles.text}>
            <nav aria-label="Ścieżka" class={styles.crumbs}>
              <ol>
                <For each={props.breadcrumbs}>
                  {(item) => (
                    <li>
                      {item.href ? <NavLink href={item.href}>{item.name}</NavLink> : <span aria-current="page">{item.name}</span>}
                    </li>
                  )}
                </For>
              </ol>
            </nav>
            <h1 class={styles.title}>{props.title}</h1>
            <p class={styles.lead}>{props.lead}</p>
            <div class="btn-row">
              <a class="btn btn-signal" href={site.phoneHref}>
                <Icon name="phone" />
                Zadzwoń: <span class="nowrap">{site.phoneDisplay}</span>
              </a>
              <Show when={props.secondary}>
                {(s) => (
                  <NavLink class="btn btn-outline" href={s().href}>
                    {s().label}
                  </NavLink>
                )}
              </Show>
            </div>
            <Show when={props.facts}>
              {(facts) => (
                <ul class={styles.facts}>
                  <For each={facts()}>
                    {(fact) => (
                      <li>
                        <Icon name="check" size={18} />
                        {fact}
                      </li>
                    )}
                  </For>
                </ul>
              )}
            </Show>
          </div>
          <Show when={props.aside}>
            <div class={styles.aside}>{props.aside}</div>
          </Show>
        </div>
      </section>
      <WaveEdge from="var(--ink)" to={props.next ?? "var(--white)"} />
    </>
  );
}
