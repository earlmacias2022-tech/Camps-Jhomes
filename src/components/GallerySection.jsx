import { galleryItems } from '../data/galleryItems';
import { ImagePlaceholderIcon } from './Icons';
import '../styles/gallery.css';

function GallerySection() {
  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        <div className="gallery-heading">
          <div>
            <span className="gallery-eyebrow">The grounds</span>
            <h2>Spaces across the campsite</h2>
          </div>
          <p>
            Photo slots below highlight the five areas of Camp J Homes.
            Property photos will appear here as they are uploaded.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <figure
              className={`gallery-item ${index === 0 ? 'gallery-item-featured' : ''}`}
              key={item.id}
            >
              <div className="gallery-slot">
                <ImagePlaceholderIcon size={18} />
                <span>Photo coming soon</span>
              </div>
              <figcaption className="gallery-caption">
                <div>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
                <span className="gallery-caption-number tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
