import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
export async function getStaticPaths() {
  return (await getCollection('notes'))
    .filter((n) => n.id.startsWith('templates/'))
    .map((n) => ({
      params: { template: n.id.split('/')[1] + '.zh-CN' },
      props: { content: n.data.zh },
    }));
}
export const GET: APIRoute = ({ props }) =>
  new Response(
    props.content.replace(/^# ([^\n]+)\n\n[^\n]+/, '# $1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'),
    { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } },
  );
