"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import type { ListItem } from "@/lib/content";
import { labelOf, SECTIONS, type HomeSection, type Section } from "@/lib/sections";
import { cameFromItem, nav } from "@/lib/nav";
import CompanyList from "./CompanyList";
import ItemList from "./ItemList";
import Social from "./Social";

interface Props {
  lists: Record<Section, ListItem[]>;
  about: ReactNode;
}

/** The coloured title on the homepage. Picking a section swaps the list below it. */
export default function HomePicker({ lists, about }: Props) {
  const [section, setSection] = useState<HomeSection>(() =>
    cameFromItem() && nav.from === "/" ? nav.section : "projects"
  );
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    (menu.current!.firstElementChild as HTMLElement).focus({ preventScroll: true });
    const outside = (e: PointerEvent) => {
      if (!root.current!.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current!.focus({ preventScroll: true });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) return;
    if (e.key === "Escape") close();
    else if (e.key === "Tab") setOpen(false);
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const options = [...menu.current!.children] as HTMLElement[];
      const step = e.key === "ArrowDown" ? 1 : -1;
      const i = options.indexOf(document.activeElement as HTMLElement);
      options[(i + step + options.length) % options.length].focus();
    }
  };

  return (
    <section>
      <div className="head home">
        <div className={`picker is-${section}`} ref={root} onKeyDown={onKeyDown}>
          <h2 className="title">
            <button
              ref={button}
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {labelOf(section)}
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M4 8l8 8 8-8" />
              </svg>
            </button>
          </h2>
          {open && (
            <div className="options" role="menu" ref={menu}>
              {SECTIONS.filter((s) => s.id !== section).map((s) => (
                <button
                  key={s.id}
                  role="menuitem"
                  className={`is-${s.id}`}
                  onClick={() => {
                    setSection(s.id);
                    close();
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {section === "about" && <Social />}
      </div>

      {SECTIONS.map(({ id }) => (
        <div key={id} className={`panel is-${id}`} hidden={id !== section}>
          {id === "about" ? (
            about
          ) : id === "work" ? (
            <CompanyList />
          ) : (
            <ItemList section={id} items={lists[id]} place="/" active={id === section} />
          )}
        </div>
      ))}
    </section>
  );
}
