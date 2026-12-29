"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { nav } from "@/lib/nav";
import { createPlayground } from "@/lib/playground";
import { SECTIONS } from "@/lib/sections";
import Arcade from "./Arcade";
import Email from "./Email";
import Madly from "./Madly";

const GAMES = [
  { id: "juggle", label: "Juggle", color: "yellow" },
  { id: "bricks", label: "Bricks", color: "blue" },
  { id: "jump", label: "Jump", color: "pink" },
];

/** The frame of every page: Madly, the arcade machine, the footer, and the playground. */
export default function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const isHome = path === "/";
  const logo = useRef<HTMLAnchorElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const page = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const message = useRef<HTMLDivElement>(null);
  const footer = useRef<HTMLElement>(null);
  const games = useRef<HTMLDivElement>(null);
  const record = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    nav.previous = path;
  }, [path]);

  useEffect(() => {
    if (!isHome) return;
    return createPlayground({
      page: page.current!,
      stage: stage.current!,
      canvas: canvas.current!,
      message: message.current!,
      logo: logo.current!,
      button: button.current!,
      footer: footer.current!,
      tabs: [...games.current!.children] as HTMLElement[],
      record: record.current!,
    });
  }, [isHome]);

  return (
    <>
      <div className="page">
        <header className="top">
          <Link href="/" className="logo" aria-label="Home" ref={logo}>
            <Madly />
          </Link>
          <button
            className="arcade"
            aria-label="Play a mini game"
            title="Play"
            hidden={!isHome}
            ref={button}
          >
            <Arcade />
            <svg className="x" viewBox="0 0 24 24" aria-hidden>
              <path d="M4 4l16 16M20 4L4 20" />
            </svg>
          </button>
        </header>
        <main ref={page}>{children}</main>
      </div>

      <div className="stage" tabIndex={0} role="group" aria-label="Game" hidden ref={stage}>
        <canvas aria-hidden ref={canvas} />
        <div className="message" aria-live="polite" ref={message} />
      </div>

      <footer className="footer" ref={footer}>
        <div>
          <nav className="menu while-reading" aria-label="Main">
            {SECTIONS.map(({ id, label }) => (
              <Link
                key={id}
                href={`/${id}`}
                className={`is-${id}`}
                aria-current={path.split("/")[1] === id ? "page" : undefined}
              >
                <span>{label}</span>
              </Link>
            ))}
          </nav>
          <Email className="while-reading" />

          <div className="menu while-playing" role="group" aria-label="Mini games" ref={games}>
            {GAMES.map(({ id, label, color }) => (
              <button key={id} data-game={id} className={color}>
                <span>{label}</span>
              </button>
            ))}
          </div>
          <p className="record while-playing" ref={record} />
        </div>
      </footer>
    </>
  );
}
