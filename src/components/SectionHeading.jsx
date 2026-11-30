const TITLE_CLASS = {
  hero: 'heading-hero',
  display: 'heading-display',
};

const MARKER_CLASS = {
  blue: 'marker',
  whatsapp: 'marker-whatsapp',
};

function renderTitle(title, highlight, marker) {
  const index = highlight ? title.lastIndexOf(highlight) : -1;
  if (index < 0) return title;

  return (
    <>
      {title.slice(0, index)}
      <span className={MARKER_CLASS[marker]}>{highlight}</span>
      {title.slice(index + highlight.length)}
    </>
  );
}

export function SectionHeading({
  id,
  title,
  highlight = '',
  marker = 'blue',
  variant = 'display',
  description = null,
  as: Heading = 'h2',
}) {
  return (
    <div className="flex flex-col gap-4 text-center">
      <Heading id={id} className={TITLE_CLASS[variant]}>
        {renderTitle(title, highlight, marker)}
      </Heading>
      {description && <p className="heading-lead">{description}</p>}
    </div>
  );
}
