"use client";

import * as React from "react";
import PushpinTearFooter from "@/components/ui/pushpin-tear-footer";
import { VisitorTracker } from "@/components/visitor-counter/VisitorTracker";

export function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <VisitorTracker />
      <PushpinTearFooter
        brand="Prof. Surajit Borkotokey"
        name="Prof. Surajit Borkotokey"
        logoHref="/"
        logo={
          <span
            style={{
              fontSize: "1.1em",
              fontWeight: 600,
              letterSpacing: "-0.03em",
            }}
          >
            SB
          </span>
        }
        sheet="#1b365d"
        paper="#f7f5ee"
        sheetInk="#ffffff"
        paperInk="#1b365d"
        seed={7}
        height="min(80svh, 640px)"
        email=""
        newsletter={null}
        status={{
          label: "Department of Mathematics · Dibrugarh University",
          href: "/#contact",
        }}
        mark=""
        timeZone=""
        socials={[]}
        columns={[
          {
            title: "sections",
            links: [
              { label: "Home", href: "/" },
              { label: "Research", href: "/#research" },
              { label: "Fellowships", href: "/#fellowships" },
            ],
            cta: null,
          },
          {
            title: "archive",
            links: [
              { label: "Blogs", href: "/blog" },
              { label: "Subscribe", href: "/#subscribe" },
              { label: "Contact", href: "/#contact" },
            ],
            cta: null,
          },
        ]}
        chat={null}
        sideLinks={[]}
        copyright={`© ${currentYear} Surajit Borkotokey`}
        credit=""
        handle={{ label: "Blogs", href: "/blog" }}
      />
    </>
  );
}

export default PublicFooter;
