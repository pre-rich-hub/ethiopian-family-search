import Icon from '@/components/ui/Icon';
import { site } from '@/lib/site';

/** WhatsApp button that stays in the bottom corner of every page. */
export default function WhatsAppFloat({ label }: { label: string }) {
  return (
    <a className="wa-float" href={site.whatsapp} aria-label={`${label}, ${site.phone}`}>
      <Icon name="whatsapp" />
      <span>WhatsApp</span>
    </a>
  );
}
