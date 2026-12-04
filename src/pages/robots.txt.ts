import type {APIRoute} from 'astro';
export const GET:APIRoute=({site})=>new Response(`User-agent: *\n${site ? `Allow: /\nDisallow: /api/\nSitemap: ${new URL('/sitemap.xml',site)}\n` : 'Disallow: /\n'}`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
