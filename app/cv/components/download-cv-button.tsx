"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { downloadCvPdf } from "./cv-pdf";

export default function DownloadCVButton({
  className = "btn btn-dark side-cv",
}: {
  className?: string;
}) {
  const [busy, setBusy] = useState(false);

  async function onClick() {
    setBusy(true);
    try {
      await downloadCvPdf();
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" className={className} onClick={onClick} disabled={busy}>
      <Download size={17} aria-hidden="true" />
      {busy ? "Preparing…" : "Download CV"}
    </button>
  );
}