"use client";

import Link from "next/link";
import { useState } from "react";
import { labelOf, type Section } from "@/lib/sections";
import { nav } from "@/lib/nav";
import Arrow from "./Arrow";

/** Goes back to the list where the item was opened: the homepage or the section. */
export default function BackLink({ section }: { section: Section }) {
  const [href] = useState(() =>
    nav.from === "/" && nav.section === section ? "/" : `/${section}`
  );
  return (
    <Link className="back" href={href} scroll={nav.from !== href}>
      <Arrow to="left" /> <b>{labelOf(section)}</b>
    </Link>
  );
}
