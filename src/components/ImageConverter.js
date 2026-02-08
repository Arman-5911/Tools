import React, { useState } from "react";

const ImageConverter = () => {
  const [imgSrc, setImgSrc] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImgSrc(reader.result);
    reader.readAsDataURL(file);
  };

  const convertImage = () => {
    if (!imgSrc) return;
    const img = new Image();
    img.src = imgSrc;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width || img.width;
      canvas.height = height || img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
      }, "image/png");
    };
  };

  return (
    <div className="tool-card">
      <h2>Image Converter & Resize</h2>
      <input type="file" accept="image/*" onChange={handleUpload} />
      <input
        type="number"
        placeholder="Width (optional)"
        value={width}
        onChange={(e) => setWidth(e.target.value)}
      />
      <input
        type="number"
        placeholder="Height (optional)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <button onClick={convertImage}>Convert to PNG</button>
      {downloadUrl && (
        <a href={downloadUrl} download="converted.png">
          Download PNG
        </a>
      )}
    </div>
  );
};

export default ImageConverter;
