import { Icon } from '../components/Icon.jsx';
import { InstagramIcon } from '../components/InstagramIcon.jsx';
import { BUSINESS_HOURS, CONTACT_CHANNELS, SATURDAY_HOURS } from '../data/contact.js';
import { externalLinkProps } from '../lib/externalLinkProps.js';

export function ContactAside() {
  return (
    <aside className="panel-navy flex flex-col gap-4 p-6 md:p-8 lg:col-span-4">
      <span className="pill-sky">{CONTACT_CHANNELS.eyebrow}</span>
      <h3 className="font-display text-headline-sm font-bold">{CONTACT_CHANNELS.title}</h3>
      <p className="font-display text-body-sm">{CONTACT_CHANNELS.description}</p>

      <ul className="flex flex-col gap-2">
        {CONTACT_CHANNELS.items.map((channel) => (
          <li key={channel.id}>
            <a href={channel.href} className="row-dark" {...externalLinkProps(channel.href)}>
              {channel.icon === 'instagram' ? (
                <InstagramIcon size="sm" />
              ) : (
                <Icon name={channel.icon} size="sm" />
              )}
              <span className="flex min-w-0 flex-col">
                <span className="font-display text-body-sm">{channel.label}</span>
                <span className="font-display text-body-md font-semibold break-all">
                  {channel.value}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-1 pt-2">
        <p className="font-display text-body-md font-semibold">{CONTACT_CHANNELS.hoursLabel}</p>
        <p className="flex items-center gap-2 font-display text-body-sm">
          <Icon name="schedule" size="sm" />
          {BUSINESS_HOURS}
        </p>
        <p className="flex items-center gap-2 font-display text-body-sm">
          <Icon name="schedule" size="sm" />
          {SATURDAY_HOURS}
        </p>
      </div>
    </aside>
  );
}
