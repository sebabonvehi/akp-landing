import { SectionHeading } from '../components/SectionHeading.jsx';
import { CONTACT_HEADING } from '../data/contact.js';
import { ContactAside } from './ContactAside.jsx';
import { ContactForm } from './ContactForm.jsx';

export function ContactSection() {
  return (
    <section id="contacto" aria-labelledby="contact-title" className="section">
      <div className="container-page flex flex-col gap-10">
        <SectionHeading id="contact-title" marker="whatsapp" {...CONTACT_HEADING} />

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="card-c lg:col-span-8">
            <ContactForm />
          </div>
          <ContactAside />
        </div>
      </div>
    </section>
  );
}
