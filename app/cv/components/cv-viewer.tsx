"use client";

import { useEffect, useRef, useState } from "react";
import { Download, FileText, Printer } from "lucide-react";
import { profile } from "@/data/profile";
import CVDocument from "./cv-documents";
import { SHEET_W, fitPages, exportPdf } from "./cv-pdf";

export default function CVViewer() {
  const docRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [busy, setBusy] = useState(false);
  const [docH, setDocH] = useState(SHEET_W * 2);

  useEffect(() => {
    const el = docRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setDocH(el.offsetHeight));
    ro.observe(el);
    setDocH(el.offsetHeight);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive && docRef.current) fitPages(docRef.current);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const fit = () => {
      const w = boxRef.current?.clientWidth ?? SHEET_W;
      setScale(Math.min(1, w / SHEET_W));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  async function build(mode: "save" | "open") {
    const el = docRef.current;
    if (!el) return;
    const tab = mode === "open" ? window.open("", "_blank") : null;
    setBusy(true);
    try {
      await exportPdf(el, mode, tab);
    } catch (e) {
      tab?.close();
      throw e;
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="cv-toolbar cv-no-print">
        <div className="cv-file">
          <span className="cv-file-icon">
            <FileText size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="cv-file-text">
            <strong>{profile.name} — CV</strong>
            <span>Generated from profile data</span>
          </span>
        </div>
        <div className="cv-toolbar-actions">
          <button
            type="button"
            className="btn btn-dark btn-icon"
            onClick={() => build("save")}
            disabled={busy}
          >
            <Download size={16} aria-hidden="true" />
            {busy ? "Preparing…" : "Download PDF"}
          </button>
          <button
            type="button"
            className="btn btn-outline btn-icon"
            onClick={() => build("open")}
            disabled={busy}
          >
            <Printer size={16} aria-hidden="true" />
            Open PDF
          </button>
        </div>
      </div>

      <div ref={boxRef} className="cv-stage">
        {/* The wrapper reserves the scaled height so the page doesn't leave a gap */}
        <div
          className="cv-scale"
          style={{ width: SHEET_W * scale, height: docH * scale }}
        >
          <div
            className="cv-scale-inner"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              width: SHEET_W,
            }}
          >
            <CVDocument ref={docRef} />
          </div>
        </div>
      </div>

      <style>{`
        .cv-stage { margin-top: 1.5rem; overflow: hidden; }
        .cv-scale { margin: 0 auto; box-shadow: 0 2px 18px rgba(0,0,0,.18); }
        @media print {
          body *:not(:has(.cv-doc)):not(.cv-doc):not(.cv-doc *) { display: none !important; }
          html, body, body *:has(.cv-doc) {
            margin: 0 !important; padding: 0 !important; border: 0 !important;
            width: auto !important; max-width: none !important;
            height: auto !important; min-height: 0 !important;
            overflow: visible !important; box-shadow: none !important;
            transform: none !important; position: static !important;
            background: none !important;
          }
        }
      `}</style>
    </>
  );
}
