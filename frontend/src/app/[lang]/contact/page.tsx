import type { Metadata } from 'next';
import PageHero from '@/components/layout/PageHero';
import ContactForm from '@/components/forms/ContactForm';
import JsonLd from '@/components/ui/JsonLd';
import Icon from '@/components/ui/Icon';
import Rich from '@/components/ui/Rich';
import { fromParams } from '@/lib/dict';
import { loc } from '@/lib/i18n';
import { pageGraph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = await fromParams(params);
  return pageMeta({ lang, href: '/contact/', ...t.seo.contact, photo: { src: PHOTO } });
}

const PHOTO = '/photos/adoptee-heritage-trips-6.jpg';

export default async function ContactPage({ params }: Props) {
  const { lang, t } = await fromParams(params);
  const c = t.contactPage;
  const channels = [
    { icon: 'whatsapp', label: c.quickest, value: site.phone, href: site.whatsapp },
    { icon: 'mail', label: t.common.email, value: site.email, href: `mailto:${site.email}` },
    { icon: 'mail', label: c.emailAlt, value: site.emailAlt, href: `mailto:${site.emailAlt}` },
    { icon: 'phone', label: c.phone, value: site.phone, href: site.phoneHref },
  ] as const;

  return (
    <>
      <JsonLd graph={pageGraph({ lang, t, href: '/contact/', ...t.seo.contact, photo: { src: PHOTO }, type: 'ContactPage', name: t.common.contact })} />
      <PageHero
        lang={lang}
        t={t}
        title={t.common.contact}
        eyebrow={c.eyebrow}
        kicker={c.kicker}
        lede={c.lede}
        photo={{ label: c.photo, src: PHOTO, alt: '' }}
      />
      <section className="section">
        <div className="wrap contact">
          <div className="contact__channels">
            <p className="eyebrow" data-reveal>{c.reach}</p>
            <ul className="channels">
              {channels.map((ch, i) => (
                <li key={ch.value + i} data-reveal={String((i % 3) + 1)}>
                  <a className="channel" href={ch.href}>
                    <span className="channel__icon"><Icon name={ch.icon} /></span>
                    <span className="channel__text"><small>{ch.label}</small>{ch.value}</span>
                    <Icon name="arrow" className="icon channel__go" />
                  </a>
                </li>
              ))}
              <li data-reveal>
                <div className="channel">
                  <span className="channel__icon"><Icon name="pin" /></span>
                  <span className="channel__text"><small>{c.based}</small>{t.common.city}</span>
                </div>
              </li>
            </ul>
            <div className="social">
              <a href={site.facebook}><Icon name="facebook" /> Facebook</a>
              <a href={site.instagram}><Icon name="instagram" /> Instagram</a>
            </div>
          </div>

          <div className="contact__form card" data-reveal="2">
            <h2><Rich text={c.formTitle} /></h2>
            <p className="contact__note">
              <Rich text={c.formNote} links={{ request: loc(lang, '/how-it-works/start-a-search/#request') }} />
            </p>
            <ContactForm lang={lang} t={t.contactForm} common={t.common} />
          </div>
        </div>
      </section>
    </>
  );
}
