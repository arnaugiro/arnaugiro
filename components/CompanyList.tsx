/* eslint-disable @next/next/no-img-element */
import { Fragment, type CSSProperties } from "react";
import { COMPANIES } from "@/lib/companies";

/** Work: one row per company. A click opens the products below it. */
export default function CompanyList() {
  return (
    <ul className="rows companies">
      {COMPANIES.map(({ name, years, logo, facts, products }, i) => (
        <li key={name} style={{ "--i": i } as CSSProperties}>
          <details>
            <summary className="row">
              <img className="th" src={logo} alt="" />
              <span className="company">
                <span className="name">
                  <span>{name}</span> <small>{years}</small>
                </span>
                <span className="facts">
                  {facts.map((fact) => (
                    <Fragment key={fact}>
                      <span>{fact}</span>{" "}
                    </Fragment>
                  ))}
                </span>
              </span>
              <svg className="chevron" viewBox="0 0 24 24" aria-hidden>
                <path d="M4 8l8 8 8-8" />
              </svg>
            </summary>
            <ul className="products">
              {products.map((product) => (
                <li key={product}>{product}</li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ul>
  );
}
