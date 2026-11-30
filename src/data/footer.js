import { BRAND_NAME } from './brand.js';
import {
  BUSINESS_HOURS,
  EMAIL_GENERAL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOCATION,
  LOCATION_URL,
  PHONE_DISPLAY,
  SATURDAY_HOURS,
  WHATSAPP_URL,
} from './contact.js';

export const FOOTER_TAGLINE = 'Nuestros casos son realizados con el flujo CAD/CAM.';

export const FOOTER_CONTACT = {
  title: 'Contacto',
  items: [
    {
      id: 'whatsapp',
      icon: 'chat',
      value: PHONE_DISPLAY,
      href: WHATSAPP_URL,
      label: `Escribinos por WhatsApp al ${PHONE_DISPLAY}`,
    },
    {
      id: 'email',
      icon: 'mail',
      value: EMAIL_GENERAL,
      href: `mailto:${EMAIL_GENERAL}`,
      label: `Enviar un email a ${EMAIL_GENERAL}`,
    },
    {
      id: 'location',
      icon: 'location_on',
      value: LOCATION,
      href: LOCATION_URL,
      label: 'Ver ubicación en Google Maps',
    },
  ],
};

export const FOOTER_INSTAGRAM = {
  href: INSTAGRAM_URL,
  handle: INSTAGRAM_HANDLE,
  label: `Instagram de AKP (${INSTAGRAM_HANDLE})`,
};

export const FOOTER_HOURS = {
  title: 'Horario',
  lines: [BUSINESS_HOURS, SATURDAY_HOURS],
};

export const FOOTER_LEGAL = BRAND_NAME;
