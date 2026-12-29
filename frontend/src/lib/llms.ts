import { getNav, getPages, getPosts } from './content';
import { getDict } from './dict';
import { languages, loc } from './i18n';
import { sectionKeys, site } from './site';

const url = (path: string) => `${site.url}${path}`;
const text = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

/** Main facts, all of them also stated on the site's own pages. */
function intro() {
  const t = getDict('en');
  return `# ${site.name}

> ${t.home.welcomeText} Founded on ${t.common.founded} by Sisay Tilahun, who personally leads the searches. It is not an adoption agency, a government body or an NGO.

Key facts:

- Based in ${t.common.city}; field searches take place in towns, villages and kebeles across Ethiopia
- The first consultation and document review are free, with no registration fee and no obligation
- There is no fixed price: expected field expenses are explained before paid fieldwork begins
- No search can be guaranteed to find a family member, and no completion time is promised
- No one is pressured into contact; personal information is kept confidential
${t.stats.map((s) => `- ${s.value} ${s.label}: ${s.detail}`).join('\n')}

Contact: ${site.email} | WhatsApp and phone ${site.phone} | ${url('/contact/')}
`;
}

/** /llms.txt: a short guide to the site for AI assistants (llmstxt.org). */
export function llmsIndex() {
  const t = getDict('en');
  const pages = getPages('en');
  const sections = getNav('en').map((s) => {
    const links = s.links.map((l) => `- [${l.label}](${url(l.href)}): ${pages.find((p) => p.href === l.href)!.description}`);
    return `## ${s.label}\n\n${links.join('\n')}`;
  });
  const guides = getPosts('en').map((p) => `- [${p.title}](${url(`/blog/${p.slug}/`)}): ${p.excerpt}`);
  const others = languages.filter((l) => l.code !== 'en').map((l) => `- [${l.name}](${url(loc(l.code, '/'))})`);
  return text(`${intro()}
${sections.join('\n\n')}

## Guides

${guides.join('\n')}

## Optional

- [${t.header.testimonials}](${url('/testimonials/')}): ${t.seo.testimonials.description}
- [Full text of the site](${url('/llms-full.txt')})
${others.join('\n')}
`);
}

/** /llms-full.txt: every English page and guide as plain Markdown. */
export function llmsFull() {
  const plain = (md: string) => md.trim().replace(/<summary>(.+?)<\/summary>/g, '### $1').replace(/<\/?details>\n*/g, '').replace(/\]\((\/[^)]*)\)/g, (_, href) => `](${url(href)})`);
  const pages = sectionKeys.flatMap((key) => getPages('en').filter((p) => p.section === key).sort((a, b) => a.order - b.order));
  const docs = [
    ...pages.map((p) => ({ title: p.title, href: p.href, body: p.body })),
    ...getPosts('en').map((p) => ({ title: p.title, href: `/blog/${p.slug}/`, body: p.body })),
  ];
  return text(`${intro()}\n${docs.map((d) => `---\n\n# ${d.title}\n\nSource: ${url(d.href)}\n\n${plain(d.body)}`).join('\n\n')}\n`);
}
