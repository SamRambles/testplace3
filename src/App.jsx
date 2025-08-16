import React, { useState, useRef, useEffect } from "react";

export default function App() {
  const [imgURL, setImgURL] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef();

  function loadFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image.");
      return;
    }
    const url = URL.createObjectURL(file);
    setImgURL((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.length) {
      loadFile(e.dataTransfer.files[0]);
    }
  }

  return (
    <div
      className="min-h-screen bg-neutral-950 text-neutral-200 flex flex-col items-center justify-center p-8"
      onDragOver={(e) => e.preventDefault()}
      onDragEnter={() => setDragActive(true)}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
    >
      <h1 className="text-2xl mb-4">DitherLab</h1>

      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => loadFile(e.target.files[0])}
        className="hidden"
      />

      <div
        className="w-96 h-64 border-2 border-dashed border-neutral-700 flex items-center justify-center cursor-pointer"
        onClick={() => fileInputRef.current.click()}
      >
        {imgURL ? (
          <img src={imgURL} alt="preview" className="max-h-full max-w-full" />
        ) : (
          <span>Click or drag an image here</span>
        )}
      </div>

      {dragActive && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center pointer-events-none">
          <div className="bg-neutral-800 border border-neutral-600 px-4 py-2 rounded">
            Drop image to upload
          </div>
        </div>
      )}
    </div>
  );
}
