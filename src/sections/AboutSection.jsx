import { ABOUT_CALLOUT, ABOUT_HEADING, ABOUT_PARAGRAPHS } from '../data/about.js';

export function AboutSection() {
  return (
    <section id="nosotros" aria-labelledby="about-title" className="section">
      <div className="container-page">
        <div className="panel-navy grid gap-8 md:grid-cols-12">
          <h2 id="about-title" className="heading-display text-on-navy md:col-span-4">
            {ABOUT_HEADING.title}
          </h2>

          <div className="flex flex-col gap-4 md:col-span-8">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph.id} className="font-display text-body-lg">
                {paragraph.text}
              </p>
            ))}
            <div className="callout-sky">
              <p className="font-display text-headline-sm font-bold">{ABOUT_CALLOUT.lead}</p>
              <p className="body-c">{ABOUT_CALLOUT.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
