import React, { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { FiDownload } from "react-icons/fi";
import "./Resume.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const Resume = () => {
  const [numPages, setNumPages] = useState(null);
  const [isPDFLoading, setIsPDFLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPDFLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="resume-container">
      <h1 className="resume-title">My Resume</h1>
      {isPDFLoading ? (
        <div className="loading-container">
          <div className="bouncing-ball"></div>
        </div>
      ) : (
        <>
          <div className="pdf-container">
            <Document
              file={`${process.env.PUBLIC_URL}/Anika Ansari frontend resume.pdf`}
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              className="pdf-document"
            >
              {/* Render all pages */}
              {Array.from(new Array(numPages), (el, index) => (
                <Page key={`page_${index + 1}`} pageNumber={index + 1} scale={1.8} />
              ))}
            </Document>

            {/* Download Button */}
            <a
              href={`${process.env.PUBLIC_URL}/Anika Ansari frontend resume.pdf`}
              download="Anika Ansari frontend resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="download-btn"
            >
              <FiDownload />
            </a>
          </div>
        </>
      )}
    </div>
  );
};

export default Resume;
