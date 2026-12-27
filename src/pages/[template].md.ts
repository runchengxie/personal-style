import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
export async function getStaticPaths() {
  return (await getCollection('notes'))
    .filter((n) => n.id.startsWith('templates/'))
    .flatMap((n) => {
      const entry = (suffix: string, content: string) => ({
        params: { template: n.id.split('/')[1] + suffix },
        props: { content },
      });
      const variants = [entry('.zh-CN', n.data.zh)];
      if (n.data.en) variants.push(entry('', n.data.en));
      return variants;
    });
}
export const GET: APIRoute = ({ props }) =>
  new Response(
    props.content.replace(/^# ([^\n]+)\n\n[^\n]+/, '# $1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'),
    { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } },
  );
