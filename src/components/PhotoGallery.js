"use client";

import { useEffect, useState } from "react";

export default function PhotoGallery() {
  const [uploads, setUploads] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const photos = [
    ...Array.from({ length: 16 }, (_, index) => ({
      src: `/images/gallery/photo${index + 1}.jpg`,
      name: `Abhiraj Sinha Family Photograph ${index + 1}`,
      caption: `Family Photograph ${String(index + 1).padStart(2, "0")}`,
      uploaded: false,
    })),
    ...uploads,
  ];

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (activeIndex === null) return;
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((activeIndex + 1) % photos.length);
      if (event.key === "ArrowLeft") setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, photos.length]);

  const handleUpload = (event) => {
    const files = Array.from(event.target.files || []).filter((file) =>
      ["image/jpeg", "image/png", "image/webp"].includes(file.type)
    );
    const additions = files.map((file) => ({
      src: URL.createObjectURL(file),
      name: file.name,
      uploaded: true,
    }));
    setUploads((current) => [...current, ...additions]);
    event.target.value = "";
  };

  const removeUpload = (index) => {
    setUploads((current) => {
      const upload = current[index - 16];
      if (upload) URL.revokeObjectURL(upload.src);
      return current.filter((_, itemIndex) => itemIndex !== index - 16);
    });
  };

  const move = (direction) => {
    setActiveIndex((activeIndex + direction + photos.length) % photos.length);
  };

  return (
    <section className="section gallery-section" id="gallery">
      <div className="gallery-heading-row">
        <div className="section-heading">
          <span>07</span>
          <div><p>Moments</p><h2>Photo Gallery</h2></div>
        </div>
        <label className="upload-button">
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            multiple
            onChange={handleUpload}
          />
          <span>＋ Add Photos</span>
        </label>
      </div>
      <p className="upload-note">JPG, JPEG, PNG and WebP · Preview is stored only in this browser session</p>
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <article className="gallery-item" key={`${photo.name}-${index}`}>
            <button className="gallery-open" onClick={() => setActiveIndex(index)} aria-label={`Open ${photo.name}`}>
              <img src={photo.src} alt={photo.name} />
              <span className="gallery-caption">
                {photo.caption || photo.name}
              </span>
              <span className="zoom-label">View</span>
            </button>
            {photo.uploaded && (
              <button
                className="remove-photo"
                onClick={() => removeUpload(index)}
                aria-label={`Remove ${photo.name}`}
              >
                ×
              </button>
            )}
          </article>
        ))}
      </div>

      {activeIndex !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo preview">
          <button className="lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close">×</button>
          <button className="lightbox-nav lightbox-prev" onClick={() => move(-1)} aria-label="Previous image">‹</button>
          <div className="lightbox-image">
            <img src={photos[activeIndex].src} alt={photos[activeIndex].name} />
          </div>
          <button className="lightbox-nav lightbox-next" onClick={() => move(1)} aria-label="Next image">›</button>
        </div>
      )}
    </section>
  );
}
