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

/** Company details, printed only when they have been filled in in lib/site.ts. */
export function CompanyDetails() {
  return (
    <address>
      <strong>{site.company}</strong>
      {site.registrationNumber ? <><br />Company number: {site.registrationNumber}</> : null}
      {site.address ? <><br />{site.address}</> : null}
      {site.phone ? <><br />{site.phone}</> : null}
      <br />
      <Email />
    </address>
  );
}
