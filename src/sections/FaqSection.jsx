import { Icon } from '../components/Icon.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { FAQ_HEADING, FAQ_ITEMS } from '../data/faq.js';

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-page flex max-w-4xl flex-col gap-10">
        <SectionHeading id="faq-title" {...FAQ_HEADING} />

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => (
            <details key={item.id} className="faq-item group">
              <summary className="faq-question">
                <span>{item.question}</span>
                <Icon name="expand_more" className="faq-chevron" />
              </summary>
              <p className="body-c pb-5">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
