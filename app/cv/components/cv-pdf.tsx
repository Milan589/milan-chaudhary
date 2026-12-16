"use client";

import { createElement, createRef } from "react";
import { createRoot } from "react-dom/client";

import CVDocument from "./cv-documents";
import { profile } from "@/data/profile";
export const CV_BASENAME = "Milan_Chaudhary_Resume";
export const SHEET_W = 1092; // CV page width in px (square 1092 x 1092)
const SHEET_MM = (SHEET_W * 25.4) / 96; // same square in millimetres

export function fitPages(el: HTMLElement) {
  el.querySelectorAll<HTMLElement>(".cv-page").forEach((pg) => {
    pg.style.minHeight = "";
    let k = 1;
    pg.style.setProperty("--k", "1");
    while (pg.offsetHeight > SHEET_W && k > 0.75) {
      k = +(k - 0.02).toFixed(2);
      pg.style.setProperty("--k", String(k));
    }
  });
}

const imagesReady = (el: HTMLElement) =>
  Promise.all(
    Array.from(el.querySelectorAll("img")).map((img) =>
      img.complete
        ? null
        : new Promise<void>((res) => {
            img.onload = img.onerror = () => res();
          }),
    ),
  );

export async function exportPdf(
  el: HTMLElement,
  mode: "save" | "open",
  tab?: Window | null,
) {
  const pages = Array.from(el.querySelectorAll<HTMLElement>(".cv-page"));
  const savedMin = pages.map((p) => p.style.minHeight);

  try {
    await document.fonts.ready;
    await imagesReady(el); // profile photo
    fitPages(el);
    // Each page fills a whole number of sheets, so cuts land on page boundaries
    pages.forEach((p) => {
      p.style.minHeight = `${Math.ceil(p.offsetHeight / SHEET_W) * SHEET_W}px`;
    });

    const html2pdf = (await import("html2pdf.js")).default;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const options: any = {
      //   filename: `${profile.name.replace(/\s+/g, "_")}-resume.pdf`,
      filename: `${CV_BASENAME}.pdf`,
      margin: 0,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        scrollY: 0,
        windowWidth: SHEET_W,
      },
      jsPDF: {
        unit: "mm",
        format: [SHEET_MM, SHEET_MM],
        orientation: "portrait",
      },
      pagebreak: { mode: [] }, // each page is already sized to whole sheets
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pdf: any = await html2pdf().from(el).set(options).toPdf().get("pdf");
    pdf.setProperties({ title: CV_BASENAME, author: profile.name });

    if (mode === "save") {
      pdf.save(`${CV_BASENAME}.pdf`);
    } else {
      const url: string = pdf.output("bloburl");
      if (tab) tab.location.href = url;
      else window.open(url, "_blank");
    }
  } finally {
    pages.forEach((p, i) => (p.style.minHeight = savedMin[i]));
  }
}

export async function downloadCvPdf() {
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = `position:fixed;left:-100000px;top:0;width:${SHEET_W}px;pointer-events:none;`;
  document.body.appendChild(host);

  const root = createRoot(host);
  const ref = createRef<HTMLDivElement>();

  try {
    root.render(createElement(CVDocument, { ref }));
    // wait for React to commit the render
    for (let i = 0; i < 20 && !ref.current; i++) {
      await new Promise((r) => setTimeout(r, 25));
    }
    if (!ref.current) throw new Error("CV failed to render");
    await exportPdf(ref.current, "save");
  } finally {
    root.unmount();
    host.remove();
  }
}
