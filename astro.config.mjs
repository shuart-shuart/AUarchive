import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
const preview=process.env.AU_PREVIEW==='true';
export default defineConfig({site:preview?'https://shuart-shuart.github.io':'https://anotherunit.xyz',base:preview?'/AUarchive/':'/',output:'static',integrations:preview?[]:[sitemap()]});
