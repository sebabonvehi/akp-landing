import { useState } from 'react';
import { Button } from '../components/Button.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import {
  GALLERY_HEADING,
  GALLERY_LESS_LABEL,
  GALLERY_MORE_LABEL,
  GALLERY_PAGE,
  GALLERY_PHOTOS,
  GALLERY_TABS,
} from '../data/gallery.js';
import { bentoTileClass } from '../lib/bentoLayout.js';

const TABS = GALLERY_TABS.filter((tab) => GALLERY_PHOTOS.some((photo) => photo.stage === tab.id));

export function GallerySection() {
  const [activeTab, setActiveTab] = useState(TABS[0]?.id);
  const [visible, setVisible] = useState(GALLERY_PAGE.initial);

  if (TABS.length === 0) return null;

  const photos = GALLERY_PHOTOS.filter((photo) => photo.stage === activeTab);
  const shown = photos.slice(0, visible);

  function selectTab(id) {
    setActiveTab(id);
    setVisible(GALLERY_PAGE.initial);
  }

  function showLess() {
    setVisible(GALLERY_PAGE.initial);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document
      .getElementById('casos')
      ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  return (
    <section id="casos" aria-labelledby="gallery-title" className="section">
      <div className="container-page flex flex-col gap-10">
        <SectionHeading id="gallery-title" {...GALLERY_HEADING} />

        {TABS.length > 1 && (
          <div role="tablist" aria-label={GALLERY_HEADING.title} className="gallery-tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`gallery-tab-${tab.id}`}
                aria-selected={tab.id === activeTab}
                aria-controls="gallery-grid"
                className="gallery-tab"
                onClick={() => selectTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <ul
          id="gallery-grid"
          className="bento"
          {...(TABS.length > 1 && {
            role: 'tabpanel',
            'aria-labelledby': `gallery-tab-${activeTab}`,
          })}
        >
          {shown.map((photo, index) => (
            <li key={photo.file} className={bentoTileClass(index, shown.length)}>
              <figure className="size-full">
                {photo.pairSrc ? (
                  <div className="bento-split">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="bento-split-image"
                    />
                    <img
                      src={photo.pairSrc}
                      alt={photo.pairAlt}
                      loading="lazy"
                      decoding="async"
                      className="bento-split-image"
                    />
                  </div>
                ) : (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="bento-image"
                  />
                )}
                <figcaption className="bento-caption">
                  <span className="truncate">{photo.caption}</span>
                  {photo.piece && <span className="bento-piece">{photo.piece}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        {shown.length < photos.length ? (
          <Button
            icon="expand_more"
            className="self-center"
            onClick={() => setVisible((count) => count + GALLERY_PAGE.step)}
          >
            {GALLERY_MORE_LABEL}
          </Button>
        ) : (
          visible > GALLERY_PAGE.initial && (
            <Button icon="expand_less" className="self-center" onClick={showLess}>
              {GALLERY_LESS_LABEL}
            </Button>
          )
        )}
      </div>
    </section>
  );
}
