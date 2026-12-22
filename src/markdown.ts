import { posix } from 'node:path';
import { Marked, Renderer } from 'marked';
import Slugger from 'github-slugger';
import { slug } from './catalog';
import type { Locale } from './i18n';

export const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
export const root = (locale: Locale) => base + (locale === 'zh' ? 'zh/' : '');

export function renderNote(id: string, text: string, locale: Locale) {
  const toc: { anchor: string; label: string }[] = [];
  const slugs = new Slugger();
  const renderer = new Renderer();
  renderer.heading = function ({ depth, tokens }) {
    const title = this.parser.parseInline(tokens);
    const label = title.replace(/<[^>]*>/g, '');
    const anchor = slugs.slug(label);
    if (depth === 2) toc.push({ anchor, label });
    return '<h' + depth + ' id="' + anchor + '">' + title + '</h' + depth + '>';
  };
  renderer.link = function (token) {
    const [path, hash] = token.href.split('#');
    if (path.endsWith('.md') && !path.includes(':')) {
      const dest = posix.join(posix.dirname(id), path.replace(/(\.zh-CN)?\.md$/, ''));
      const href = root(locale) + (dest === 'README' ? '' : slug(dest) + '/') + (hash ? '#' + hash : '');
      return Renderer.prototype.link.call(this, { ...token, href });
    }
    return Renderer.prototype.link.call(this, token);
  };
  // GitHub-only title and language links are already in the site layout.
  const body = text.replace(/^# [^\n]+\n\n\[[^\n]+\n/, '');
  const html = new Marked({ renderer })
    .parse(body, { async: false })
    .replaceAll('<table>', '<div class="scroll" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>');
  return { html, toc };
}
