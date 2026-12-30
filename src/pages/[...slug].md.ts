import type { APIRoute } from 'astro';
import { getAllTwins } from '../lib/twins';

export async function getStaticPaths() {
  const twins = await getAllTwins(import.meta.env.SITE ? new URL(import.meta.env.SITE) : undefined);
  return twins.map((t) => ({ params: { slug: t.slug }, props: { markdown: t.markdown } }));
}

export const GET: APIRoute = ({ props }) => {
  return new Response(props.markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
