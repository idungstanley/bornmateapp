import type { ReactNode } from "react";
import { site } from "@/lib/site";

/** A titled text page. Legal pages pass `legal` to show the date they last changed. */
export function Doc({ title, lead, legal, children }: { title: string; lead: ReactNode; legal?: boolean; children: ReactNode }) {
  return (
    <main id="main">
      <div className="doc-head">
        <div className="doc-wrap">
          <h1>{title}</h1>
          <p>{lead}</p>
          {legal ? <p className="doc-date">Last updated {site.legalUpdated}</p> : null}
        </div>
      </div>
      <article className="doc-wrap doc">{children}</article>
    </main>
  );
}

export function Email() {
  return <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>;
}

/** Company details from lib/site.ts. Any that are blank are left out. */
export function CompanyDetails() {
  return (
    <address>
      <strong>{site.company}</strong>
      {site.registrationNumber ? <><br />CAC registration number: {site.registrationNumber}</> : null}
      {site.address ? <><br />{site.address}</> : null}
      {site.phone ? <><br /><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></> : null}
      <br />
      <Email />
    </address>
  );
}
