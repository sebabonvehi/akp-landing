import { SectionHeading } from '../components/SectionHeading.jsx';
import { GALLERY_HEADING, GALLERY_PHOTOS } from '../data/gallery.js';

export function GallerySection() {
  if (GALLERY_PHOTOS.length === 0) return null;

  return (
    <section id="casos" aria-labelledby="gallery-title" className="section">
      <div className="container-page flex flex-col gap-10">
        <SectionHeading id="gallery-title" {...GALLERY_HEADING} />

        <ul className="bento">
          {GALLERY_PHOTOS.map((photo, index) => (
            <li
              key={photo.file}
              className={index === 0 ? 'bento-tile bento-tile-lg' : 'bento-tile'}
            >
              <figure className="size-full">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="bento-image"
                />
                <figcaption className="bento-caption">
                  <span className="truncate">{photo.caption}</span>
                  {photo.piece && <span className="bento-piece">{photo.piece}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
