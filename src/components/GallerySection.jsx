import { useEffect, useState } from 'react';
import { galleryItems } from '../data/galleryItems';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
} from './Icons';
import '../styles/gallery.css';

function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % galleryItems.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  function showPrevious() {
    setActiveIndex(
      (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
    );
  }

  function showNext() {
    setActiveIndex((prev) => (prev + 1) % galleryItems.length);
  }

  return (
    <section
      className="gallery-section"
      id="gallery"
      aria-labelledby="gallery-heading"
    >
      <div className="gallery-container">
        <div className="gallery-heading">
          <h2 id="gallery-heading">Spaces across the campsite</h2>
          <p>
            Explore real scenes from Camp J Homes — from warmly lit A-frame
            cabins and open-air lofts to the bonfire clearing and sunlit pine
            grounds.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <figure
              className={`gallery-item ${index === 0 ? 'gallery-item-featured' : ''}`}
              key={item.id}
            >
              <button
                type="button"
                className="gallery-trigger"
                aria-label={`View larger photo: ${item.title}`}
                onClick={() => setActiveIndex(index)}
              >
                <img src={item.image} alt={item.alt} loading="lazy" />
                <div className="gallery-scrim" aria-hidden="true" />
                <span className="gallery-expand" aria-hidden="true">
                  <ExpandIcon size={15} />
                </span>
                <figcaption className="gallery-caption">
                  <span className="gallery-category">{item.category}</span>
                  <h3>{item.title}</h3>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="gallery-lightbox-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="gallery-lightbox-bar">
              <div>
                <span className="gallery-lightbox-category">
                  {activeItem.category}
                </span>
                <h3>{activeItem.title}</h3>
              </div>
              <button
                type="button"
                className="gallery-lightbox-close"
                aria-label="Close photo preview"
                onClick={() => setActiveIndex(null)}
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div className="gallery-lightbox-media">
              <img src={activeItem.image} alt={activeItem.alt} />
            </div>

            <div className="gallery-lightbox-footer">
              <p>{activeItem.description}</p>
              <div className="gallery-lightbox-controls">
                <button
                  type="button"
                  className="gallery-lightbox-nav"
                  aria-label="Previous photo"
                  onClick={showPrevious}
                >
                  <ChevronLeftIcon size={18} />
                </button>
                <span className="gallery-lightbox-count tabular-nums">
                  {activeIndex + 1} / {galleryItems.length}
                </span>
                <button
                  type="button"
                  className="gallery-lightbox-nav"
                  aria-label="Next photo"
                  onClick={showNext}
                >
                  <ChevronRightIcon size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default GallerySection;
