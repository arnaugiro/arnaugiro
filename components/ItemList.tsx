"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { ListItem } from "@/lib/content";
import type { Section } from "@/lib/sections";
import { cameFromItem, nav } from "@/lib/nav";
import Arrow from "./Arrow";

interface Props {
  section: Section;
  items: ListItem[];
  place: string; // path of the page that shows this list
  active?: boolean; // false while another section is picked on the homepage
}

interface RowProps {
  item: ListItem;
  dated?: boolean; // the square shows the date instead of a picture
  children?: ReactNode;
}

function Row({ item, dated, children }: RowProps) {
  const words = item.title.split(" ");
  const last = words.pop();
  return (
    <>
      {item.soon ? (
        <span className="th soon" />
      ) : dated ? (
        <span className="th date">
          {item.month} <b>{item.year}</b>
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="th" src={item.thumbnail} alt="" />
      )}
      <span className="name">
        {item.externalUrl ? (
          <span>
            {words.join(" ")}{" "}
            <span className="together">
              {last} <Arrow to="out" />
            </span>
          </span>
        ) : (
          <span>{item.title}</span>
        )}
        {children}
      </span>
    </>
  );
}

export default function ItemList({ section, items, place, active = true }: Props) {
  const list = useRef<HTMLUListElement>(null);

  // Coming back from an item: return to the same place in the list
  useLayoutEffect(() => {
    if (cameFromItem() && nav.from === place) window.scrollTo(0, nav.y);
  }, [place]);

  // Items below the screen wait there, and appear softly while scrolling
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...list.current!.children].filter(
      (li) => li.getBoundingClientRect().top > innerHeight
    ) as HTMLElement[];
    const observer = new IntersectionObserver((entries) =>
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          const li = entry.target as HTMLElement;
          li.style.setProperty("--i", String(i));
          li.classList.remove("off");
          observer.unobserve(li);
        })
    );
    waiting.forEach((li) => {
      li.classList.add("off");
      observer.observe(li);
    });
    return () => {
      observer.disconnect();
      waiting.forEach((li) => li.classList.remove("off"));
    };
  }, [active]);

  const dated = section === "stories";

  const remember = () => {
    nav.from = place;
    nav.section = section;
    nav.y = window.scrollY;
  };

  return (
    <ul className="rows" ref={list}>
      {items.map((item, i) => (
        <li key={item.slug} style={{ "--i": Math.min(i, 6) } as CSSProperties}>
          {item.soon ? (
            <div className="row is-soon">
              <Row item={item}>
                <small>soon</small>
              </Row>
            </div>
          ) : item.externalUrl ? (
            <a className="row" href={item.externalUrl} target="_blank" rel="noopener">
              <Row item={item} dated={dated} />
            </a>
          ) : (
            <Link className="row" href={`/${section}/${item.slug}`} onClick={remember}>
              <Row item={item} dated={dated} />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
