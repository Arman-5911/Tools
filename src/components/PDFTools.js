import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";

const PDFTools = () => {
  const [files, setFiles] = useState([]);
  const [mergedPdfUrl, setMergedPdfUrl] = useState("");

  const handleFiles = (e) => {
    setFiles(Array.from(e.target.files));
    setMergedPdfUrl("");
  };

  const mergePDFs = async () => {
    if (files.length < 2) return alert("Select at least 2 PDFs to merge");

    const mergedPdf = await PDFDocument.create();

    for (let file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(arrayBuffer);
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedPdfBytes = await mergedPdf.save();
    const blob = new Blob([mergedPdfBytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    setMergedPdfUrl(url);
  };

  return (
    <div className="tool-card">
      <h2>PDF Tools: Merge PDFs</h2>
      <input type="file" multiple accept="application/pdf" onChange={handleFiles} />
      <button onClick={mergePDFs}>Merge PDFs</button>
      {mergedPdfUrl && (
        <a href={mergedPdfUrl} download="merged.pdf">
          Download Merged PDF
        </a>
      )}
      <p style={{ marginTop: "15px", fontStyle: "italic" }}>
        Note: Split or PDF→Word not implemented in-browser due to complexity.
      </p>
    </div>
  );
};

export default PDFTools;
