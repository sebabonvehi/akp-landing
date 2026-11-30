import { Icon } from '../components/Icon.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { SERVICES, SERVICES_HEADING } from '../data/services.js';

const { description } = SERVICES_HEADING;

export function ServicesSection() {
  return (
    <section id="servicios" aria-labelledby="services-title" className="section">
      <div className="container-page flex flex-col gap-10">
        <SectionHeading
          id="services-title"
          as="h1"
          variant="hero"
          title={SERVICES_HEADING.title}
          highlight={SERVICES_HEADING.highlight}
          description={
            <>
              {description.before}
              <span className="pill-inline">{description.pill}</span>
              {description.after}
            </>
          }
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.id} className="card-c">
              <span className="badge-c" aria-hidden="true">
                {service.badge}
              </span>
              <h3 className="card-title-c">{service.name}</h3>
              <p className="body-c">{service.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                {service.indications.map((indication) => (
                  <li key={indication} className="chip-check">
                    <Icon name="check" size="sm" />
                    {indication}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
