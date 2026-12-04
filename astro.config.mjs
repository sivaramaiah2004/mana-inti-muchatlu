// import {defineConfig} from 'astro/config';
// import node from '@astrojs/node';
// import {loadEnv} from 'vite';
// const env=loadEnv(process.env.NODE_ENV || 'development',process.cwd(),'');
// export default defineConfig({site:process.env.SITE_URL || env.SITE_URL || undefined,output:'server',adapter:node({mode:'standalone'}),server:{host:'0.0.0.0',allowedHosts:['.e2b.app']},vite:{server:{allowedHosts:true}}});

import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sivaramaiah2004.github.io',
  base: '/mana-inti-muchatlu',
});
