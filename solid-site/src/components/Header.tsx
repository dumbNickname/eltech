import { createSignal, For } from "solid-js";
import navigation from "~/data/navigation.json";
import site from "~/data/site.json";
import Icon from "./Icon";
import Logo from "./Logo";
import NavLink from "./NavLink";
import styles from "./Header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = createSignal(false);
  let menuRef!: HTMLDialogElement;

  // Modal <dialog>: the browser makes the page behind it inert, traps focus,
  // closes on Esc and returns focus to the menu button on close.
  function openMenu() {
    menuRef.showModal();
    setMenuOpen(true);
  }

  function closeMenu() {
    menuRef.close();
  }

  // Light dismiss for browsers without <dialog closedby>.
  function handleMenuClick(e: MouseEvent) {
    if ("closedBy" in HTMLDialogElement.prototype || e.target !== menuRef) return;
    const r = menuRef.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) closeMenu();
  }

  return (
    <header class={styles.header}>
      <div class={`container ${styles.bar}`}>
        <NavLink href="/" class={styles.brand} aria-label="ElTech, strona główna">
          <Logo class={styles.logo} />
        </NavLink>

        <nav class={styles.nav} aria-label="Główna">
          <ul>
            <For each={navigation.main}>
              {(item) => (
                <li>
                  <NavLink href={item.href} class={styles.navLink}>
                    {item.label}
                  </NavLink>
                </li>
              )}
            </For>
          </ul>
        </nav>

        <a class={`btn btn-signal ${styles.call}`} href={site.phoneHref}>
          <Icon name="phone" />
          <span class={styles.callNumber}>{site.phoneDisplay}</span>
          <span class={styles.callShort}>Zadzwoń</span>
        </a>

        <button
          type="button"
          class={styles.menuButton}
          aria-haspopup="dialog"
          aria-expanded={menuOpen() ? "true" : "false"}
          aria-controls="site-menu"
          onClick={openMenu}
        >
          <span class={styles.burger} aria-hidden="true" />
          <span class="visually-hidden">Menu</span>
        </button>
      </div>

      <dialog
        id="site-menu"
        ref={menuRef}
        class={`${styles.menu} on-dark`}
        aria-label="Menu"
        closedby="any"
        onClose={() => setMenuOpen(false)}
        onClick={handleMenuClick}
      >
        <div class={styles.menuTop}>
          <Logo class={styles.logo} />
          <button type="button" class={styles.menuClose} onClick={closeMenu}>
            <span aria-hidden="true">×</span>
            <span class="visually-hidden">Zamknij menu</span>
          </button>
        </div>
        <nav aria-label="Menu">
          <ul class={styles.menuList}>
            <li>
              <NavLink href="/">Strona główna</NavLink>
            </li>
            <For each={navigation.main}>
              {(item) => (
                <li>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              )}
            </For>
            <li>
              <NavLink href="/rozdzielnice">Rozdzielnice</NavLink>
            </li>
            <li>
              <NavLink href="/pomiary-elektryczne">Pomiary elektryczne</NavLink>
            </li>
          </ul>
        </nav>
        <div class={styles.menuContact}>
          <a class="btn btn-signal" href={site.phoneHref}>
            <Icon name="phone" />
            {site.phoneDisplay}
          </a>
          <a class="btn btn-outline" href={`mailto:${site.email}`}>
            <Icon name="mail" />
            Napisz e-mail
          </a>
          <p class={styles.menuHours}>{site.hoursShort}</p>
        </div>
      </dialog>
    </header>
  );
}
