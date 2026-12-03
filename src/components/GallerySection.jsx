import { galleryItems } from '../data/galleryItems';
import '../styles/gallery.css';

function GallerySection() {
  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        <div className="gallery-heading">
          <div>
            <span className="gallery-eyebrow">A GLIMPSE OF CAMP J HOMES</span>
            <h2>Moments Worth Remembering.</h2>
          </div>
          <p>
            Take a look at the spaces, scenery, and simple experiences waiting
            for you. More photos will be added as the Camp J Homes gallery grows.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <figure
              className={`gallery-item ${item.layout}`}
              key={item.id}
            >
              <div className={`gallery-placeholder gallery-placeholder-${index + 1}`}>
                <span className="gallery-placeholder-mark">CJH</span>
                <span className="gallery-placeholder-label">PHOTO COMING SOON</span>
              </div>
              <figcaption className="gallery-caption">
                <div>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
                <span className="gallery-caption-number">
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
